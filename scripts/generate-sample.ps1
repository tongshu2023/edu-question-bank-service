$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$samplePath = Join-Path $root "samples\question-bank-sample.json"
$csvPath = Join-Path $root "samples\question-bank-sample.csv"

$questions = Get-Content -Raw -Encoding UTF8 -LiteralPath $samplePath | ConvertFrom-Json
$rows = foreach ($q in $questions) {
  [PSCustomObject]@{
    id = $q.id
    type = $q.type
    difficulty = $q.difficulty
    knowledge_point = $q.knowledgePoint
    question = $q.question
    options = ($q.options -join " | ")
    answer = $q.answer
    explanation = $q.explanation
  }
}

$rows | Export-Csv -LiteralPath $csvPath -NoTypeInformation -Encoding UTF8
Write-Host "Generated sample CSV: $csvPath"
