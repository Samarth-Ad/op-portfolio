$ErrorActionPreference = 'Stop'
$nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
$windowsNode = if ($nodeCommand) {
  $nodeCommand.Source
} else {
  Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'
}
if (-not (Test-Path -LiteralPath $windowsNode)) {
  throw 'Windows Node.js is needed for the WSL phone preview bridge.'
}
& $windowsNode (Join-Path $PSScriptRoot 'phone-preview.mjs')
exit $LASTEXITCODE