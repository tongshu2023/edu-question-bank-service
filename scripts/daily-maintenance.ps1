param(
  [switch]$NoPush
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$logDir = Join-Path $root "logs"
$reportDir = Join-Path $root "maintenance-reports"
$date = Get-Date -Format "yyyy-MM-dd"
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

New-Item -ItemType Directory -Force -Path $logDir, $reportDir | Out-Null

$logPath = Join-Path $logDir "$date-maintenance.log"
$reportPath = Join-Path $reportDir "$date.md"

function Log($message) {
  $line = "[$(Get-Date -Format "yyyy-MM-dd HH:mm:ss")] $message"
  $line | Tee-Object -FilePath $logPath -Append
}

Set-Location $root

Log "Starting edu-question-bank-service maintenance."

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw "git is not available."
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "node is not available."
}

Log "Generating sample CSV."
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $root "scripts\generate-sample.ps1") | Tee-Object -FilePath $logPath -Append

Log "Generating inbound traffic pages."
& node (Join-Path $root "scripts\generate-traffic-pages.mjs") | Tee-Object -FilePath $logPath -Append

$status = git status --short
$changed = -not [string]::IsNullOrWhiteSpace(($status -join "`n"))

$report = @(
  "# Daily Maintenance Report"
  ""
  "- Time: $timestamp"
  "- Changed: $changed"
  "- NoPush: $NoPush"
  ""
  "## Git Status"
  ""
  '```text'
  (($status | Out-String).Trim())
  '```'
)

$report -join "`n" | Set-Content -LiteralPath $reportPath -Encoding UTF8

git add .

$postAddStatus = git status --short
$hasCommit = -not [string]::IsNullOrWhiteSpace(($postAddStatus -join "`n"))

if ($hasCommit) {
  $message = "chore: daily maintenance $date"
  Log "Committing changes: $message"
  git commit -m $message | Tee-Object -FilePath $logPath -Append

  if (-not $NoPush) {
    Log "Pushing changes."
    git push | Tee-Object -FilePath $logPath -Append
  } else {
    Log "Skipping push because -NoPush was set."
  }
} else {
  Log "No changes to commit."
}

Log "Maintenance complete."
