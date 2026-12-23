# Steel Path: controls the Spotify app installed on this computer.
# Reads commands from stdin (toggle, next, prev, vol N) and writes one JSON line per change. Ends when stdin closes.
$ErrorActionPreference='SilentlyContinue'
[Console]::OutputEncoding=New-Object Text.UTF8Encoding $false
Add-Type -AssemblyName System.Runtime.WindowsRuntime
Add-Type -TypeDefinition @'
using System;using System.Runtime.InteropServices;using System.Diagnostics;using System.Collections.Generic;
namespace SP{
[ComImport,Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]class Enumr{}
[ComImport,Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IEnum{int EnumAudioEndpoints(int f,int m,out IDevs d);}
[ComImport,Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IDevs{int GetCount(out int n);int Item(int i,out IDev d);}
[ComImport,Guid("D666063F-1587-4E43-81F1-B948E807363F"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IDev{int Activate(ref Guid id,int c,IntPtr p,[MarshalAs(UnmanagedType.IUnknown)]out object o);}
[ComImport,Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IMgr{int a();int b();int GetSessionEnumerator(out ISess s);}
[ComImport,Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface ISess{int GetCount(out int n);int GetSession(int i,[MarshalAs(UnmanagedType.IUnknown)]out object c);}
[ComImport,Guid("BFB7FF88-7239-4FC9-8FA2-07C950BE9C6D"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface ICtl{int a();int b();int c();int d();int e();int f();int g();int h();int i();int j();int k();int GetProcessId(out uint p);}
[ComImport,Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IVol{int SetMasterVolume(float v,ref Guid g);int GetMasterVolume(out float v);}
public static class Mix{
// v<0: only read. Returns 0-100, or -1 when Spotify has no sound session.
public static int Vol(int v){int r=-1;try{var ids=new HashSet<uint>();foreach(var p in Process.GetProcessesByName("Spotify"))ids.Add((uint)p.Id);if(ids.Count==0)return -1;
IDevs ds;((IEnum)(object)new Enumr()).EnumAudioEndpoints(0,1,out ds);int n;ds.GetCount(out n);for(int i=0;i<n;i++){IDev d;ds.Item(i,out d);var g=typeof(IMgr).GUID;object o;if(d.Activate(ref g,23,IntPtr.Zero,out o)!=0)continue;ISess s;((IMgr)o).GetSessionEnumerator(out s);int m;s.GetCount(out m);
for(int j=0;j<m;j++){object c;s.GetSession(j,out c);uint q;((ICtl)c).GetProcessId(out q);if(!ids.Contains(q))continue;var a=(IVol)c;var z=Guid.Empty;if(v>=0)a.SetMasterVolume(Math.Min(v,100)/100f,ref z);float x;a.GetMasterVolume(out x);r=(int)Math.Round(x*100);}}}catch{}return r;}}}
'@
$as=[System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'}|select -First 1
function Wait-Op($o,$t){$k=$as.MakeGenericMethod($t).Invoke($null,@($o));if($k.Wait(2000)){$k.Result}}
$TM=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime]
$TP=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties,Windows.Media.Control,ContentType=WindowsRuntime]
$mgr=Wait-Op ($TM::RequestAsync()) $TM
function Get-Sp{foreach($s in $mgr.GetSessions()){if($s.SourceAppUserModelId -like '*spotify*'){return $s}}}
$in=New-Object IO.StreamReader ([Console]::OpenStandardInput()),([Text.Encoding]::ASCII)
$rd=$in.ReadLineAsync();$last='';$next=[DateTime]::MinValue
while($true){
  if($rd.Wait(120)){
    $c=$rd.Result;if($c -eq $null){break}
    $rd=$in.ReadLineAsync();$s=Get-Sp
    if($c -match '^vol (\d{1,3})$'){[void][SP.Mix]::Vol([int]$Matches[1])}
    elseif($s){if($c -eq 'toggle'){[void]$s.TryTogglePlayPauseAsync()}elseif($c -eq 'next'){[void]$s.TrySkipNextAsync()}elseif($c -eq 'prev'){[void]$s.TrySkipPreviousAsync()}}
    $next=[DateTime]::UtcNow.AddMilliseconds(250)
    continue
  }
  if([DateTime]::UtcNow -lt $next){continue}
  $next=[DateTime]::UtcNow.AddMilliseconds(1000)
  $s=Get-Sp;$o=[ordered]@{on=$false;run=$false;title='';artist='';vol=[SP.Mix]::Vol(-1)}
  if($s){$o.on=$true;$o.run=("$($s.GetPlaybackInfo().PlaybackStatus)" -eq 'Playing');$p=Wait-Op ($s.TryGetMediaPropertiesAsync()) $TP;if($p){$o.title="$($p.Title)";$o.artist="$($p.Artist)"}}
  $j=ConvertTo-Json $o -Compress
  if($j -ne $last){$last=$j;[Console]::Out.WriteLine($j);[Console]::Out.Flush()}
}
