using System;
using System.Diagnostics;
using System.IO;
using System.IO.Pipes;
using System.Management;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Threading;
using Microsoft.Win32.SafeHandles;

// 普通用户进程。仅与内置 AppRoute 网络服务通信，随 AppRoute 会话释放。
internal static class ProcessRoutingPipe
{
    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetNamedPipeServerProcessId(SafePipeHandle pipe, out uint pid);

    private static readonly Stopwatch Heartbeat = Stopwatch.StartNew();
    private static long lastRequest;
    private static string guardFile;
    private static string generation;

    private static bool LeaseValid()
    {
        try { return String.Equals(File.ReadAllText(guardFile), generation, StringComparison.Ordinal); }
        catch { return false; }
    }

    private static uint ServicePid()
    {
        using (var svc = new ManagementObject("Win32_Service.Name='AppRouteProcessRouting'"))
        {
            svc.Get();
            string root = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
            string expected = Path.Combine(root, "AppRoute Network", "AppRoute.Network.exe");
            string image = Convert.ToString(svc["PathName"]).Trim().Trim('"');
            if (!String.Equals(image, expected, StringComparison.OrdinalIgnoreCase))
                throw new IOException("service path");
            return Convert.ToUInt32(svc["ProcessId"]);
        }
    }

    private static NamedPipeClientStream Open(string name, uint expectedPid, PipeDirection direction)
    {
        var pipe = new NamedPipeClientStream(".", name, direction, PipeOptions.None, TokenImpersonationLevel.Identification);
        try {
            pipe.Connect(1200);
            uint pid;
            if (expectedPid == 0 || !GetNamedPipeServerProcessId(pipe.SafePipeHandle, out pid) || pid != expectedPid)
                throw new IOException("service identity");
            pipe.ReadMode = PipeTransmissionMode.Message;
            return pipe;
        } catch { pipe.Dispose(); throw; }
    }

    private static byte[] ReadMessage(NamedPipeClientStream pipe)
    {
        var bytes = new byte[65536];
        int used = 0;
        do {
            if (used == bytes.Length) throw new IOException("protocol size");
            int n = pipe.Read(bytes, used, bytes.Length - used);
            if (n == 0) throw new EndOfStreamException();
            used += n;
        } while (!pipe.IsMessageComplete);
        Array.Resize(ref bytes, used);
        return bytes;
    }

    private static int Main(string[] args)
    {
        Guid nonce;
        if (args.Length != 2 || !Guid.TryParseExact(args[1], "D", out nonce)) return 2;
        guardFile = Path.GetFullPath(args[0]);
        generation = args[1];
        if (!LeaseValid()) return 3;
        try {
            uint pid = ServicePid();
            using (var ctl = Open("AppRoute.ProcessRouting.v1", pid, PipeDirection.InOut))
            using (var watchdog = new Timer(delegate {
                if (!LeaseValid() || Heartbeat.ElapsedMilliseconds - Interlocked.Read(ref lastRequest) > 30000)
                    Environment.Exit(0);
            }, null, 250, 250)) {
                Console.WriteLine("READY");
                string line;
                while ((line = Console.ReadLine()) != null) {
                    if (line.Length > 87384 || !LeaseValid()) break;
                    var request = Convert.FromBase64String(line);
                    if (request.Length < 4 || request.Length > 65536) break;
                    uint op = BitConverter.ToUInt32(request, 0);
                    if (!(op == 1 || op == 2 || op == 4 || op == 6 || op == 9 || op == 15 || op == 16 || op == 19)) break;
                    Interlocked.Exchange(ref lastRequest, Heartbeat.ElapsedMilliseconds);
                    ctl.Write(request, 0, request.Length);
                    Console.WriteLine(Convert.ToBase64String(ReadMessage(ctl)));
                }
            }
            return 0;
        }
        catch (UnauthorizedAccessException) { Console.WriteLine("DENIED"); return 4; }
        catch (TimeoutException) { Console.WriteLine("BUSY"); return 5; }
        catch { Console.WriteLine("UNAVAILABLE"); return 6; }
    }
}
