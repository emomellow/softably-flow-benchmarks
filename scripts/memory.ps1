param([string]$Executable)
$ErrorActionPreference='Stop'
if(!$Executable){$Executable=Join-Path (Split-Path $PSScriptRoot -Parent) 'target\automation\debug\softably_flow.exe'}
$records=@()
foreach($item in Get-CimInstance Win32_Process -Filter "Name='softably_flow.exe'"){
    if($item.ExecutablePath -ne $Executable){continue}
    $p=Get-Process -Id $item.ProcessId -ErrorAction SilentlyContinue
    if(!$p){continue}
    $kind='application'
    if($item.CommandLine -match '--type=([^\s"]+)'){$kind=$Matches[1]}
    $records+=@{pid=$p.Id;kind=$kind;working_set_bytes=$p.WorkingSet64;private_bytes=$p.PrivateMemorySize64;cpu_seconds=$p.TotalProcessorTime.TotalSeconds}
}
$os=Get-CimInstance Win32_OperatingSystem
@{date=[DateTime]::UtcNow.ToString('o');available_bytes=[int64]$os.FreePhysicalMemory*1024;total_bytes=[int64]$os.TotalVisibleMemorySize*1024;processes=@($records)} | ConvertTo-Json -Depth 5 -Compress
