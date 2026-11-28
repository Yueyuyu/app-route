using System;
using System.Diagnostics;
using System.IO;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Security.AccessControl;
using System.Security.Principal;
using System.ServiceProcess;
using System.Threading;
using Microsoft.Win32.SafeHandles;

internal sealed class NetworkService : ServiceBase
{
    internal const string NameInScm = "AppRouteProcessRouting";
    internal const string Channel = "AppRoute.ProcessRouting.v1";
    internal static readonly string DirectoryPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "AppRoute Network");
    private readonly object sync = new object();
    private NamedPipeServerStream pipe;
    private Process engine;
    private volatile bool stopping;

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetNamedPipeClientProcessId(SafePipeHandle pipe, out uint pid);

    private static int Main(string[] args)
    {
        if (args.Length == 3 && args[0] == "--engine") {
            int session;
            if (!Int32.TryParse(args[1], out session) || session <= 0) return 2;
            return EngineSession.Work(session, args[2]);
        }
        if (args.Length != 0) return 2;
        ServiceBase.Run(new NetworkService { ServiceName = NameInScm, CanStop = true, CanShutdown = true, AutoLog = false });
        return 0;
    }
    protected override void OnStart(string[] args)
    {
        var owner = new SecurityIdentifier(File.ReadAllText(Path.Combine(DirectoryPath, "owner.sid")).Trim());
        var acl = new PipeSecurity();
        acl.AddAccessRule(new PipeAccessRule(new SecurityIdentifier(WellKnownSidType.NetworkSid, null), PipeAccessRights.FullControl, AccessControlType.Deny));
        acl.AddAccessRule(new PipeAccessRule(new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null), PipeAccessRights.FullControl, AccessControlType.Allow));
        acl.AddAccessRule(new PipeAccessRule(owner, PipeAccessRights.ReadWrite, AccessControlType.Allow));
        new Thread(delegate() { Serve(owner, acl); }) { IsBackground = true }.Start();
    }
    private void Serve(SecurityIdentifier owner, PipeSecurity acl)
    {
        while (!stopping) {
            try {
                using (var client = new NamedPipeServerStream(Channel, PipeDirection.InOut, 1, PipeTransmissionMode.Message, PipeOptions.Asynchronous, 65536, 65536, acl)) {
                    lock (sync) { if (stopping) return; pipe = client; }
                    client.WaitForConnection();
                    uint pid;
                    if (!GetNamedPipeClientProcessId(client.SafePipeHandle, out pid)) continue;
                    int session;
                    using (var peer = Process.GetProcessById(checked((int)pid))) session = peer.SessionId;
                    if (session <= 0) continue;
                    using (var child = new Process()) {
                        child.StartInfo = new ProcessStartInfo {
                            FileName = Path.Combine(DirectoryPath, "AppRoute.Network.exe"),
                            Arguments = "--engine " + session + " " + owner.Value,
                            WorkingDirectory = DirectoryPath, UseShellExecute = false, CreateNoWindow = true,
                            RedirectStandardInput = true, RedirectStandardOutput = true
                        };
                        lock (sync) { if (stopping) return; child.Start(); engine = child; }
                        try {
                            var data = new byte[65536];
                            while (client.IsConnected && !stopping) {
                                int count = 0;
                                do {
                                    if (count == data.Length) throw new InvalidDataException();
                                    int n = client.Read(data, count, data.Length - count);
                                    if (n == 0) throw new EndOfStreamException();
                                    count += n;
                                } while (!client.IsMessageComplete);
                                child.StandardInput.WriteLine(Convert.ToBase64String(data, 0, count));
                                string encoded = child.StandardOutput.ReadLine();
                                if (encoded == null || encoded.Length > 87384) break;
                                byte[] response = Convert.FromBase64String(encoded);
                                client.Write(response, 0, response.Length);
                            }
                        } finally {
                            lock (sync) { Kill(child); engine = null; }
                            child.WaitForExit(3000);
                        }
                    }
                }
            } catch (Exception) { if (!stopping) Thread.Sleep(200); }
            finally { lock (sync) { pipe = null; } }
        }
    }
    private static void Kill(Process p) { try { if (p != null && !p.HasExited) p.Kill(); } catch (InvalidOperationException) { } }
    protected override void OnShutdown() { OnStop(); }
    protected override void OnStop()
    {
        stopping = true;
        lock (sync) { Kill(engine); if (pipe != null) pipe.Dispose(); }
    }
}
