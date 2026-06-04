$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$taskName = "Edu Question Bank Service Daily"
$script = Join-Path $root "scripts\daily-maintenance.ps1"

if (-not (Test-Path -LiteralPath $script)) {
  throw "Maintenance script not found: $script"
}

$action = New-ScheduledTaskAction `
  -Execute "powershell.exe" `
  -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$script`""

$trigger = New-ScheduledTaskTrigger -Daily -At 2:20am
$settings = New-ScheduledTaskSettingsSet `
  -AllowStartIfOnBatteries `
  -DontStopIfGoingOnBatteries `
  -StartWhenAvailable `
  -MultipleInstances IgnoreNew

Register-ScheduledTask `
  -TaskName $taskName `
  -Action $action `
  -Trigger $trigger `
  -Settings $settings `
  -Description "Regenerate and publish edu-question-bank-service inbound pages daily." `
  -Force | Out-Null

Write-Host "Installed scheduled task: $taskName"
Write-Host "Runs daily at 02:20."
