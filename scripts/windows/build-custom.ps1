# Experimental personal build. Run using PowerShell on Windows.
param([ValidateSet("x64","arm64")][string]$Cpu = "x64", [string]$Out = "build-custom")
$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path
Push-Location $root
try {
  foreach ($tool in @("node","pnpm","gh","tar")) { if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) { throw "Missing required tool: $tool" } }
  if (Test-Path -LiteralPath $Out) { throw "Output already exists; choose a new -Out directory." }
  $output = [System.IO.Path]::GetFullPath($Out, $root)
  $engine = Join-Path ([System.IO.Path]::GetTempPath()) ("ardia-custom-" + [guid]::NewGuid().ToString("N"))
  try {
    pnpm install --frozen-lockfile
    if ($LASTEXITCODE -ne 0) { throw "Dependency install failed" }
    pnpm -C apps/desktop test:symbols
    if ($LASTEXITCODE -ne 0) { throw "Icon tests failed" }
    pnpm -C apps/desktop build:win
    if ($LASTEXITCODE -ne 0) { throw "Windows UI build failed" }
    & "$PSScriptRoot/fetch-engine.ps1" -Cpu $Cpu -Out $engine
    & "$PSScriptRoot/assemble-webui.ps1" -Engine $engine -Ui apps/desktop/dist/win -Out $output
    if (-not (Test-Path (Join-Path $output "chrome.exe"))) { throw "Missing compiled launcher" }
    if (-not (Test-Path (Join-Path $output "ardia-ui/index.html"))) { throw "Missing browser UI" }
    Write-Host "Experimental build: $output"
  } finally {
    if (Test-Path -LiteralPath $engine) { Remove-Item -LiteralPath $engine -Recurse -Force }
  }
} finally { Pop-Location }
