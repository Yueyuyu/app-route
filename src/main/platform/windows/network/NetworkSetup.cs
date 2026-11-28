using System;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Management;
using System.Reflection;
using System.Security.AccessControl;
using System.Security.Cryptography;
using System.Security.Principal;
using System.ServiceProcess;
using System.Threading;

[assembly: AssemblyTitle("AppRoute Windows 应用分流")]
[assembly: AssemblyProduct("AppRoute")]
internal static class NetworkSetup
{
    private const string Service = "AppRouteProcessRouting";
    private static readonly string Root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "AppRoute Network");
    private static readonly string Binary = Path.Combine(Root, "AppRoute.Network.exe");
    private static readonly string Owner = Path.Combine(Root, "owner.sid");
    private static readonly string[] Files = { "AppRoute.Network.exe", "AppRoute.Transport.dll", "WinDivert.dll", "WinDivert64.sys" };
    private static int Main(string[] args)
    {
        try {
            if (args.Length == 1 && args[0] == "verify") { VerifyPayload(); return 0; }
            if (args.Length == 1 && args[0] == "status") return InstalledFor(WindowsIdentity.GetCurrent().User.Value) && Running() ? 0 : 3;
            if (args.Length < 1 || args.Length > 2 || args[0] != "install" && args[0] != "remove") return 2;
            string owner = args.Length == 2 ? new SecurityIdentifier(args[1]).Value : WindowsIdentity.GetCurrent().User.Value;
            if (args.Length == 1 && args[0] == "install" && InstalledFor(owner) && Running()) return 0;
            if (args.Length == 1 && args[0] == "remove" && !File.Exists(Owner)) return 0;
            if (!IsAdmin()) {
                if (args.Length != 1) return 2;
                var si = new ProcessStartInfo(Assembly.GetExecutingAssembly().Location, args[0] + " " + owner) { UseShellExecute = true, Verb = "runas", WorkingDirectory = Environment.SystemDirectory };
                using (var p = Process.Start(si)) { p.WaitForExit(); return p.ExitCode; }
            }
            if (!owner.StartsWith("S-1-5-21-", StringComparison.Ordinal) && !owner.StartsWith("S-1-12-1-", StringComparison.Ordinal)) return 2;
            using (var gate = new Mutex(false, @"Global\AppRoute.Network.Setup.v1")) {
                if (!gate.WaitOne(0)) return 5;
                try { return args[0] == "remove" ? Remove(owner) : Install(owner); } finally { gate.ReleaseMutex(); }
            }
        } catch (System.ComponentModel.Win32Exception ex) { return ex.NativeErrorCode == 1223 ? 1223 : 1; }
        catch { return 1; }
    }
    private static bool IsAdmin() { return new WindowsPrincipal(WindowsIdentity.GetCurrent()).IsInRole(WindowsBuiltInRole.Administrator); }
    private static byte[] Hash(Stream stream) { using (var sha = SHA256.Create()) return sha.ComputeHash(stream); }
    private static Stream Payload(string name) { var s = Assembly.GetExecutingAssembly().GetManifestResourceStream(name); if (s == null) throw new InvalidDataException(); return s; }
    private static void VerifyPayload() { foreach (string f in Files) using (var s = Payload(f)) { if (s.Length < 1024 || s.ReadByte() != 'M' || s.ReadByte() != 'Z') throw new InvalidDataException(); } }
    private static void Extract(string folder, string file) { using (var input = Payload(file)) using (var dest = new FileStream(Path.Combine(folder, file), FileMode.CreateNew, FileAccess.Write, FileShare.None)) { input.CopyTo(dest); dest.Flush(true); } }
    private static bool Same(string file) {
        using (var a = Payload(file)) using (var b = File.OpenRead(Path.Combine(Root, file))) return Hash(a).SequenceEqual(Hash(b));
    }
    private static bool ScmOwned()
    {
        using (var query = new ManagementObjectSearcher("SELECT PathName,StartName FROM Win32_Service WHERE Name='" + Service + "'"))
        using (var items = query.Get()) foreach (ManagementObject svc in items) {
            if (!String.Equals(Convert.ToString(svc["PathName"]), "\"" + Binary + "\"", StringComparison.OrdinalIgnoreCase) ||
                !String.Equals(Convert.ToString(svc["StartName"]), "LocalSystem", StringComparison.OrdinalIgnoreCase)) throw new InvalidDataException();
            return true;
        }
        return false;
    }
    private static bool InstalledFor(string owner)
    {
        try { if (!Directory.Exists(Root)) return false; CheckProtected(Root); return File.ReadAllText(Owner).Trim() == owner && Files.All(Same) && ScmOwned(); } catch { return false; }
    }
    private static void CheckProtected(string p)
    {
        var info = new DirectoryInfo(p);
        if ((info.Attributes & FileAttributes.ReparsePoint) != 0) throw new InvalidDataException();
        var acl = info.GetAccessControl();
        var admins = new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null);
        var system = new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null);
        var trustedInstaller = new SecurityIdentifier("S-1-5-80-956008885-3418522649-1831038044-1853292631-2271478464");
        var trusted = new[]{ admins.Value, system.Value, trustedInstaller.Value };
        if (!trusted.Contains(acl.GetOwner(typeof(SecurityIdentifier)).Value)) throw new UnauthorizedAccessException();
        foreach (FileSystemAccessRule r in acl.GetAccessRules(true, true, typeof(SecurityIdentifier))) {
            if (r.AccessControlType != AccessControlType.Allow || trusted.Contains(r.IdentityReference.Value) || (r.PropagationFlags & PropagationFlags.InheritOnly) != 0) continue;
            if ((r.FileSystemRights & (FileSystemRights.WriteData | FileSystemRights.AppendData | FileSystemRights.ChangePermissions | FileSystemRights.TakeOwnership | FileSystemRights.Delete | FileSystemRights.DeleteSubdirectoriesAndFiles)) != 0) throw new UnauthorizedAccessException();
        }
        foreach (FileSystemInfo child in info.EnumerateFileSystemInfos())
            if ((child.Attributes & FileAttributes.ReparsePoint) != 0) throw new InvalidDataException();
    }
    private static int Sc(string args)
    {
        using (var p = Process.Start(new ProcessStartInfo(Path.Combine(Environment.SystemDirectory, "sc.exe"), args) { UseShellExecute = false, CreateNoWindow = true })) { p.WaitForExit(); return p.ExitCode; }
    }
    private static bool Running() { using (var svc = new ServiceController(Service)) return svc.Status == ServiceControllerStatus.Running; }
    private static void Start()
    {
        using (var svc = new ServiceController(Service)) {
            if (svc.Status == ServiceControllerStatus.Stopped) svc.Start();
            svc.WaitForStatus(ServiceControllerStatus.Running, TimeSpan.FromSeconds(15));
        }
    }
    private static int Install(string owner)
    {
        VerifyPayload();
        if (Directory.Exists(Root)) {
            CheckProtected(Root);
            if (File.ReadAllText(Owner).Trim() != owner || !ScmOwned()) return 6;
            if (!InstalledFor(owner)) return Upgrade();
            Start(); return 0;
        }
        if (ScmOwned()) return 6;
        var acl = new DirectorySecurity();
        var admins = new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid,null);
        acl.SetOwner(admins);
        acl.SetAccessRuleProtection(true,false);
        var inherit = InheritanceFlags.ObjectInherit | InheritanceFlags.ContainerInherit;
        foreach (var who in new[]{admins, new SecurityIdentifier(WellKnownSidType.LocalSystemSid,null), new SecurityIdentifier(WellKnownSidType.BuiltinUsersSid,null)})
            acl.AddAccessRule(new FileSystemAccessRule(who, who.IsWellKnown(WellKnownSidType.BuiltinUsersSid) ? FileSystemRights.ReadAndExecute : FileSystemRights.FullControl, inherit, PropagationFlags.None, AccessControlType.Allow));
        Directory.CreateDirectory(Root,acl);
        CheckProtected(Root);
        bool created = false;
        try {
            foreach (string f in Files) Extract(Root, f);
            using (var s = new FileStream(Owner, FileMode.CreateNew)) using (var w = new StreamWriter(s)) w.Write(owner);
            if (Sc("create " + Service + " binPath= \"\\\"" + Binary + "\\\"\" start= auto DisplayName= \"AppRoute Windows Application Routing\"") != 0) throw new IOException();
            created = true;
            if (!ScmOwned()) throw new InvalidDataException();
            Start(); return 0;
        } catch {
            if (created && ScmOwned()) { Stop(); if (Sc("delete " + Service) != 0) return 1; }
            Clean(); throw;
        }
    }
    private static int Upgrade()
    {
        // 仅替换已确认归属 AppRoute 的四个文件。先备齐全部文件，再停止自己的服务。
        string stage = Path.Combine(Root,"update-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(stage);
        var done = new System.Collections.Generic.List<string>();
        bool keepPrevious = false;
        try {
            foreach (string f in Files) Extract(stage,f);
            Stop();
            try {
                foreach (string f in Files) {
                    // 相同的 WinDivert 驱动可能正由其他应用共享，保持其文件和服务。
                    if (Same(f)) continue;
                    File.Replace(Path.Combine(stage,f),Path.Combine(Root,f),Path.Combine(stage,f+".previous"));
                    done.Add(f);
                }
                Start(); return 0;
            } catch {
                keepPrevious = true;
                Stop();
                done.Reverse();
                foreach (string f in done) File.Replace(Path.Combine(stage,f+".previous"),Path.Combine(Root,f),null);
                Start(); keepPrevious = false; throw;
            }
        } finally {
            if (!keepPrevious) {
                foreach (string f in Files) { File.Delete(Path.Combine(stage,f)); File.Delete(Path.Combine(stage,f+".previous")); }
                Directory.Delete(stage);
            }
        }
    }
    private static void Stop() { using (var svc = new ServiceController(Service)) { if (svc.Status != ServiceControllerStatus.Stopped) { svc.Stop(); svc.WaitForStatus(ServiceControllerStatus.Stopped, TimeSpan.FromSeconds(15)); } } }
    private static int Remove(string owner)
    {
        if (!Directory.Exists(Root)) return 0;
        CheckProtected(Root);
        if (File.ReadAllText(Owner).Trim() != owner) return 6;
        if (ScmOwned()) { Stop(); if (Sc("delete " + Service) != 0) return 1; }
        Clean(); return 0;
    }
    private static void Clean()
    {
        foreach (string name in Files.Concat(new[]{"owner.sid"})) File.Delete(Path.Combine(Root,name));
        if (!Directory.EnumerateFileSystemEntries(Root).Any()) Directory.Delete(Root);
    }
}
