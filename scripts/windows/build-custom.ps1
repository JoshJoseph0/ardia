param(
  [ValidateSet("x64", "arm64")][string]$Cpu = "x64",
  [string]$Out = "build-custom",
  [string]$Engine
)
$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path
Push-Location $root
try {
  foreach ($tool in @("node", "pnpm")) { if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) { throw "Missing required tool: $tool" } }
  $nodeVersion = & node -p 'process.versions.node'
  if ($LASTEXITCODE -ne 0 -or $nodeVersion -notmatch '^\d+\.\d+\.\d+$') { throw "Could not determine the Node version" }
  if ([version]$nodeVersion -lt [version]"24.0.0") { throw "Node 24 or newer is required; found $nodeVersion. Put Node 24 on PATH and run again." }
  if (Test-Path -LiteralPath $Out) { throw "Output already exists; choose a new -Out directory." }
  $output = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Out)
  $temporaryEngine = $null
  if ($Engine) {
    if (-not (Test-Path -LiteralPath $Engine -PathType Container)) { throw "Engine directory does not exist: $Engine" }
    $engineSource = (Resolve-Path -LiteralPath $Engine).Path
    if (-not (Test-Path -LiteralPath (Join-Path $engineSource "chrome.exe") -PathType Leaf)) { throw "The engine must contain chrome.exe" }
  } else {
    foreach ($tool in @("gh", "tar")) { if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) { throw "Missing required tool for downloading the engine: $tool" } }
    $temporaryEngine = [System.IO.Path]::GetFullPath((Join-Path ([System.IO.Path]::GetTempPath()) ("ardia-custom-" + [guid]::NewGuid().ToString("N"))))
    $engineSource = $temporaryEngine
  }
  try {
    pnpm install --frozen-lockfile
    if ($LASTEXITCODE -ne 0) { throw "Dependency install failed" }
    pnpm -C apps/desktop typecheck
    if ($LASTEXITCODE -ne 0) { throw "Desktop typecheck failed" }
    pnpm -C apps/desktop test:symbols
    if ($LASTEXITCODE -ne 0) { throw "Icon tests failed" }
    pnpm -C apps/desktop build:win
    if ($LASTEXITCODE -ne 0) { throw "Windows UI build failed" }
    if ($temporaryEngine) { & "$PSScriptRoot/fetch-engine.ps1" -Cpu $Cpu -Out $engineSource }
    & "$PSScriptRoot/assemble-webui.ps1" -Engine $engineSource -Ui apps/desktop/dist/win -Out $output
    if (-not (Test-Path (Join-Path $output "chrome.exe"))) { throw "Missing compiled launcher" }
    if (-not (Test-Path (Join-Path $output "ardia-ui/index.html"))) { throw "Missing browser UI" }
    Write-Host "Experimental build: $output"
  } finally {
    if ($temporaryEngine -and (Test-Path -LiteralPath $temporaryEngine)) {
      $resolvedTemporaryEngine = (Resolve-Path -LiteralPath $temporaryEngine).Path
      $temporaryRoot = [System.IO.Path]::GetFullPath([System.IO.Path]::GetTempPath()).TrimEnd('\') + '\'
      if ($resolvedTemporaryEngine -ine $temporaryEngine -or -not $resolvedTemporaryEngine.StartsWith($temporaryRoot, [System.StringComparison]::OrdinalIgnoreCase)) { throw "Refusing to remove an unexpected engine directory: $resolvedTemporaryEngine" }
      Remove-Item -LiteralPath $resolvedTemporaryEngine -Recurse -Force
    }
  }
} finally { Pop-Location }
