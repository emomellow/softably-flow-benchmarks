param([int]$RootId,[switch]$Metadata)
$ErrorActionPreference='Stop'
$os=Get-CimInstance Win32_OperatingSystem
if($Metadata){
  [ordered]@{os=$os.Caption;build=$os.BuildNumber;cpu=(Get-CimInstance Win32_Processor | Select-Object -First 1).Name;physicalKiB=$os.TotalVisibleMemorySize;freeKiB=$os.FreePhysicalMemory} | ConvertTo-Json -Compress
  exit
}
$valid=0
foreach($index in 1..10){
if($index -gt 1){Start-Sleep -Milliseconds 950; $os=Get-CimInstance Win32_OperatingSystem}
$tree=@{}
$all=Get-CimInstance Win32_Process -Property ProcessId,ParentProcessId,Name,CreationDate
$root=$all | Where-Object ProcessId -eq $RootId
if(!$root){throw "Test process exited: $RootId"}
$tree[[int]$RootId]=$root
do {
  $before=$tree.Count
  foreach($item in $all){
    $parent=$tree[[int]$item.ParentProcessId]
    if($parent -and $item.CreationDate -ge $parent.CreationDate){$tree[[int]$item.ProcessId]=$item}
  }
} while($tree.Count -gt $before)
$rows=@(foreach($r in Get-CimInstance Win32_PerfRawData_PerfProc_Process -Property IDProcess,WorkingSetPrivate,PrivateBytes,WorkingSet){
  $p=$tree[[int]$r.IDProcess]
  if($p){
    [ordered]@{pid=$p.ProcessId;parent=$p.ParentProcessId;exe=$p.Name;resident=[long]$r.WorkingSetPrivate;commit=[long]$r.PrivateBytes;workingSet=[long]$r.WorkingSet}
  }
})
if(!$rows -or $rows.pid -notcontains $RootId){throw 'No root process in performance counters'}
$missing=@($tree.Keys | Where-Object {$_ -notin $rows.pid})
if(!$missing.Count){$valid++}
[ordered]@{utc=[DateTime]::UtcNow.ToString('o');freeKiB=$os.FreePhysicalMemory;unmatched=@($tree.Keys | Where-Object {$_ -notin $rows.pid});processes=$rows} | ConvertTo-Json -Depth 5 -Compress
if($valid -eq 3){break}

}
