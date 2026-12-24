param([string]$Profile)
$ErrorActionPreference='Stop'
$target=Join-Path (Split-Path $PSScriptRoot -Parent) 'target'
if(!($Profile.StartsWith("$target\ram-") -and $Profile -match '\\ram-[a-f0-9-]{36}\\Firefox-\d+$')){throw 'Not a benchmark profile'}
foreach($app in Get-CimInstance Win32_Process -Filter "Name='firefox.exe'"){
 if($app.CommandLine -and $app.CommandLine.Contains('-profile "'+$Profile+'"')){
   $p=Get-Process -Id $app.ProcessId -ErrorAction SilentlyContinue
   if(!$p){continue}
   $null=$p.CloseMainWindow()
   if(!$p.WaitForExit(2000)){$p.Kill($true)}
 }
}
