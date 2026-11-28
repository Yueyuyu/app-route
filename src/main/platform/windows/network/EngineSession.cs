using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using Microsoft.Win32;

// 每个已鉴权的桌面连接独占一个工作进程。释放进程会由 Windows 关闭全部临时驱动句柄。
internal sealed class EngineSession
{
    private const string Dll = "AppRoute.Transport.dll";
    [DllImport("kernel32.dll")] private static extern bool SetDefaultDllDirectories(uint flags);
    [DllImport(Dll, CallingConvention=CallingConvention.Cdecl, CharSet=CharSet.Unicode, ExactSpelling=true)]
    private static extern bool AppRoute_SetUser(string sid, uint session);
    [DllImport(Dll, CallingConvention=CallingConvention.Cdecl)] private static extern uint ProxyBridge_AddProxyConfig(int type, byte[] ip, ushort port, byte[] user, byte[] password, bool resolveDomain);
    [DllImport(Dll, CallingConvention=CallingConvention.Cdecl)] private static extern bool ProxyBridge_DeleteProxyConfig(uint id);
    [DllImport(Dll, CallingConvention=CallingConvention.Cdecl)] private static extern uint ProxyBridge_AddRule(byte[] paths, byte[] hosts, byte[] ports, IntPtr domains, int protocol, int action, uint proxy, bool local);
    [DllImport(Dll, CallingConvention=CallingConvention.Cdecl)] private static extern bool ProxyBridge_DeleteRule(uint id);
    [DllImport(Dll, CallingConvention=CallingConvention.Cdecl)] private static extern bool ProxyBridge_Start();
    [DllImport(Dll, CallingConvention=CallingConvention.Cdecl)] private static extern uint ProxyBridge_GetFlows(IntPtr buffer, uint max);
    private readonly HashSet<uint> proxies = new HashSet<uint>();
    private readonly HashSet<uint> rules = new HashSet<uint>();
    private readonly string sid;
    private bool running;
    private EngineSession(string owner) { sid = owner; }

    private static readonly HashSet<string> forbidden = new HashSet<string>(("approute approute.network approute.networkclient approute.networksetup node cmd powershell pwsh conhost cscript wscript msiexec control explorer svchost rundll32 dllhost taskhost taskhostw runtimebroker lsass services winlogon wininit csrss smss dwm codex chatgpt flclash flclashcore mihomo clash neptune neptunecore proxybridge proxybridgesvc verge-mihomo clash-verge clash-verge-service").Split(' '), StringComparer.OrdinalIgnoreCase);
    private static byte[] Utf8(string s) { return Encoding.UTF8.GetBytes(s + "\0"); }
    private static string Text(BinaryReader r, int max, bool nullable = false)
    {
        uint count = r.ReadUInt32();
        if (nullable && count == UInt32.MaxValue) return null;
        if (count > max || count > r.BaseStream.Length - r.BaseStream.Position) throw new InvalidDataException();
        string v = new UTF8Encoding(false, true).GetString(r.ReadBytes((int)count));
        if (v.IndexOf('\0') >= 0) throw new InvalidDataException();
        return v;
    }
    private static bool ValidPath(string file)
    {
        if (file.Length < 7 || file.Length >= 260 || file.IndexOfAny(new char[]{'*','?','"',',',';','|','/','\r','\n'}) >= 0 ||
            file[1] != ':' || file[2] != '\\' || file.IndexOf(':', 2) >= 0 || !file.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) ||
            !String.Equals(file, Path.GetFullPath(file), StringComparison.OrdinalIgnoreCase) || !File.Exists(file) ||
            forbidden.Contains(Path.GetFileNameWithoutExtension(file)) || file.StartsWith(Environment.GetFolderPath(Environment.SpecialFolder.Windows) + "\\", StringComparison.OrdinalIgnoreCase)) return false;
        string lower = file.ToLowerInvariant();
        if (new[]{"\\appRoute network\\","\\openai.codex_", "\\openai\\codex\\", "\\flclash\\", "\\mihomo party\\", "\\clash party\\", "\\clash verge\\", "\\neptune\\"}.Any(p => lower.Contains(p.ToLowerInvariant()))) return false;
        for (string part = file; part != null; part = Path.GetDirectoryName(part))
            if ((File.GetAttributes(part) & FileAttributes.ReparsePoint) != 0) return false;
        return true;
    }
    private bool SystemProxyPort(string port)
    {
        using (var key = Registry.Users.OpenSubKey(sid + @"\Software\Microsoft\Windows\CurrentVersion\Internet Settings")) {
            if (key == null || !Object.Equals(key.GetValue("ProxyEnable"), 1)) return false;
            foreach (string item in Convert.ToString(key.GetValue("ProxyServer")).Split(';')) {
                string[] parts = item.Trim().Split('=');
                if (parts.Length > 2 || parts.Length == 2 && parts[0] != "http" && parts[0] != "https") continue;
                Uri uri;
                string address = parts[parts.Length-1].Trim();
                if (Uri.TryCreate(address.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ? address : "http://" + address, UriKind.Absolute, out uri) &&
                    (uri.Host == "127.0.0.1" || uri.Host == "localhost") && uri.Port.ToString() == port) return true;
            }
        }
        return false;
    }
    private static void End(BinaryReader r) { if (r.BaseStream.Position != r.BaseStream.Length) throw new InvalidDataException(); }
    private static byte[] Num(uint v) { return BitConverter.GetBytes(v); }
    private byte[] Execute(byte[] frame)
    {
        using (var r = new BinaryReader(new MemoryStream(frame))) {
            uint id, op = r.ReadUInt32();
            switch (op) {
                case 1: End(r); return Num(1);
                case 2:
                    uint type = r.ReadUInt32(); string ip = Text(r, 16); uint port = r.ReadUInt32();
                    string user = Text(r, 12, true), secret = Text(r, 48, true);
                    bool valid = type == 0 ? user == "approute" && secret != null && secret.Length == 48 && secret.All(Uri.IsHexDigit) : user == null && secret == null;
                    if (type > 1 || !valid || ip != "127.0.0.1" || port == 0 || port > 65535 || r.ReadUInt32() != 1) throw new InvalidDataException();
                    End(r);
                    id = ProxyBridge_AddProxyConfig((int)type, Utf8(ip), (ushort)port, user == null ? null : Utf8(user), secret == null ? null : Utf8(secret), false);
                    if (id != 0) proxies.Add(id);
                    return Num(id);
                case 4:
                    id = r.ReadUInt32(); End(r);
                    if (!proxies.Contains(id) || !ProxyBridge_DeleteProxyConfig(id)) return Num(0);
                    proxies.Remove(id); return Num(1);
                case 6:
                    string paths = Text(r, 24575), hosts = Text(r, 48), ports = Text(r, 5), domains = Text(r, 1);
                    uint protocol = r.ReadUInt32(), action = r.ReadUInt32(), proxy = r.ReadUInt32(), local = r.ReadUInt32(); End(r);
                    string[] files = paths.Split(';');
                    if (files.Length > 40 || !files.All(ValidPath) || domains != "*" || protocol > 1 || action > 2 ||
                        (action == 0 ? !proxies.Contains(proxy) : proxy != 0) || rules.Count >= 768 ||
                        !(local == 0 && hosts == "*" && ports == "*" || local == 1 && protocol == 0 && action == 0 && hosts == "127.0.0.1" && SystemProxyPort(ports))) throw new InvalidDataException();
                    id = ProxyBridge_AddRule(Utf8(paths), Utf8(hosts), Utf8(ports), IntPtr.Zero, (int)protocol, (int)action, proxy, local == 1);
                    if (id != 0) rules.Add(id); return Num(id);
                case 9:
                    id = r.ReadUInt32(); End(r);
                    if (!rules.Contains(id) || !ProxyBridge_DeleteRule(id)) return Num(0);
                    rules.Remove(id); return Num(1);
                case 15:
                    End(r); if (!running && rules.Count > 0) running = ProxyBridge_Start();
                    return Num(running ? 1u : 0u);
                case 19:
                    uint max = r.ReadUInt32(); End(r); if (max > 400) throw new InvalidDataException(); return Flows(max);
                default: throw new InvalidDataException();
            }
        }
    }
    private byte[] Flows(uint limit)
    {
        if (!running || limit == 0) return Num(0);
        // PB_FLOW x64 对齐为 168 字节。只输出连接计数、应用和规则身份，目的地址不离开工作进程。
        IntPtr block = Marshal.AllocHGlobal(checked((int)limit * 168));
        try {
            uint n = ProxyBridge_GetFlows(block, limit);
            if (n > limit) throw new InvalidDataException();
            using (var output = new MemoryStream()) using (var w = new BinaryWriter(output)) {
                w.Write(n);
                for (int i = 0; i < n; i++) {
                    IntPtr p = IntPtr.Add(block, i * 168);
                    w.Write(Marshal.ReadInt64(p)); w.Write(Marshal.ReadInt32(p,8)); w.Write((uint)Marshal.ReadByte(p,42)); w.Write(0u);
                    w.Write(Marshal.ReadInt32(p,12)); w.Write(Marshal.ReadInt32(p,16)); w.Write(Marshal.ReadInt32(p,20));
                    w.Write(Marshal.ReadInt64(p,24)); w.Write(Marshal.ReadInt64(p,32));
                    byte[] name = new byte[40]; Marshal.Copy(IntPtr.Add(p,60),name,0,name.Length);
                    int length = Array.IndexOf(name,(byte)0); if (length < 0) length = name.Length;
                    w.Write((uint)length); w.Write(name,0,length); w.Write(0u);
                }
                return output.ToArray();
            }
        } finally { Marshal.FreeHGlobal(block); }
    }
    internal static int Work(int session, string owner)
    {
        if (!SetDefaultDllDirectories(0x800 | 0x200) || !AppRoute_SetUser(owner, (uint)session)) return 2;
        var state = new EngineSession(owner);
        string line;
        while ((line = Console.ReadLine()) != null && line.Length <= 87384) {
            byte[] response;
            try { response = state.Execute(Convert.FromBase64String(line)); }
            catch { response = Num(0); }
            Console.WriteLine(Convert.ToBase64String(response));
        }
        return 0;
    }
}
