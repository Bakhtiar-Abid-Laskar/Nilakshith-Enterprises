# PowerShell wrapper for scripts/push-to-github.mjs
$ErrorActionPreference = 'Stop'
$scriptPath = Join-Path $PSScriptRoot 'push-to-github.mjs'
& node $scriptPath @args
exit $LASTEXITCODE
