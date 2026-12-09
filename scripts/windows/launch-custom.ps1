param(
  [string]$BuildDirectory = "build-custom",
  [string]$DataDirectory = (Join-Path ([Environment]::GetFolderPath("LocalApplicationData")) "Ardia Custom Dev"),
  [switch]$Background,
  [switch]$Help
)

$ErrorActionPreference = "Stop"
if ($Help) {
  Write-Output @"
Launch the compiled Ardia custom browser with a separate persistent profile.
  -BuildDirectory <folder>  Application folder; defaults to build-custom in this repository.
  -DataDirectory <folder>   Profile folder; defaults to %LOCALAPPDATA%\Ardia Custom Dev.
  -Background              Request a nonactivating launch. Windows may remain visible.
  -Help                    Show this usage information.
Returns the launched process ID. No development server is required.
"@
  return
}
$repository = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "../..")).Path
$buildPath = if ([System.IO.Path]::IsPathRooted($BuildDirectory)) { $BuildDirectory } else { Join-Path $repository $BuildDirectory }
if (-not (Test-Path -LiteralPath $buildPath -PathType Container)) { throw "Build directory does not exist: $buildPath" }
$buildPath = (Resolve-Path -LiteralPath $buildPath).Path
if (-not (Test-Path -LiteralPath (Join-Path $buildPath "ardia-ui/index.html") -PathType Leaf)) { throw "The build contains no browser UI" }
$launcher = @("Ardia.exe", "chrome.exe") | ForEach-Object { Join-Path $buildPath $_ } | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
if (-not $launcher) { throw "The build contains neither Ardia.exe nor chrome.exe" }
if ([string]::IsNullOrWhiteSpace($DataDirectory)) { throw "A separate profile directory is required" }
foreach ($component in ($DataDirectory -split '[\\/]')) {
  if ($component -notin @(".", "..") -and ($component.EndsWith('.') -or $component.EndsWith(' ') -or $component.Contains('~'))) { throw "Use ordinary directory names without trailing dots, trailing spaces or short-name aliases" }
}
$profilePath = [System.IO.Path]::GetFullPath($ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($DataDirectory)).TrimEnd('\')
if ($profilePath -notmatch '^[A-Za-z]:\\[^:]*$') { throw "Choose a local filesystem directory without device names or alternate data streams" }
if (-not ("ArdiaCustomLauncher.NativeDrive" -as [type])) {
  Add-Type -TypeDefinition @"
using System.Runtime.InteropServices;
using System.Text;
namespace ArdiaCustomLauncher {
  public static class NativeDrive {
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    public static extern uint QueryDosDevice(string name, StringBuilder target, int capacity);
  }
}
"@
}

function Assert-OrdinaryDirectoryPath([string]$Path) {
  $drive = [System.IO.Path]::GetPathRoot($Path).TrimEnd('\')
  $device = [System.Text.StringBuilder]::new(32768)
  if ([ArdiaCustomLauncher.NativeDrive]::QueryDosDevice($drive, $device, $device.Capacity) -eq 0) { throw "Cannot verify profile drive $drive" }
  if (-not $device.ToString().StartsWith('\Device\HarddiskVolume', [System.StringComparison]::OrdinalIgnoreCase)) { throw "Use a physical local volume rather than a substituted or mapped profile drive: $drive" }
  $directory = [System.IO.DirectoryInfo]::new($Path)
  while ($null -ne $directory) {
    if (Test-Path -LiteralPath $directory.FullName) {
      $entry = Get-Item -LiteralPath $directory.FullName -Force
      if (-not $entry.PSIsContainer) { throw "A profile path component is not a directory: $($directory.FullName)" }
      if ($entry.Attributes -band [System.IO.FileAttributes]::ReparsePoint) { throw "Profile isolation requires directory paths without junctions or symbolic links: $($directory.FullName)" }
    }
    $directory = $directory.Parent
  }
}

Assert-OrdinaryDirectoryPath $profilePath
$localData = [Environment]::GetFolderPath("LocalApplicationData")
foreach ($liveName in @("Ardia", "Ardia WebUI")) {
  $livePath = [System.IO.Path]::GetFullPath((Join-Path $localData $liveName)).TrimEnd('\')
  Assert-OrdinaryDirectoryPath $livePath
  if ($profilePath -ieq $livePath -or $profilePath.StartsWith($livePath + '\', [System.StringComparison]::OrdinalIgnoreCase) -or $livePath.StartsWith($profilePath + '\', [System.StringComparison]::OrdinalIgnoreCase)) { throw "Choose a custom profile that does not overlap the existing $liveName data directory" }
}
$launchEnvironment = @{
  ARDIA_DATA_DIR = $profilePath
  ARDIA_BACKGROUND = $(if ($Background) { "1" } else { $null })
  ARDIA_REMOTE_DEBUGGING_PORT = $null
  ARDIA_TEST = $null
  ARDIA_TRACE = $null
}
$previousEnvironment = @{}
try {
  foreach ($name in $launchEnvironment.Keys) {
    $previousEnvironment[$name] = [Environment]::GetEnvironmentVariable($name, "Process")
    if ($null -eq $launchEnvironment[$name]) {
      if (Test-Path -LiteralPath ("Env:" + $name)) { Remove-Item -LiteralPath ("Env:" + $name) }
    } else {
      [Environment]::SetEnvironmentVariable($name, $launchEnvironment[$name], "Process")
    }
  }
  $arguments = @{ FilePath = $launcher; ArgumentList = "--ardia-shell=webui"; WorkingDirectory = $buildPath; PassThru = $true }
  if ($Background) { $arguments.WindowStyle = "Hidden" }
  $process = Start-Process @arguments
  Write-Output $process.Id
} finally {
  foreach ($name in $previousEnvironment.Keys) {
    if ($null -eq $previousEnvironment[$name]) {
      if (Test-Path -LiteralPath ("Env:" + $name)) { Remove-Item -LiteralPath ("Env:" + $name) }
    } else {
      [Environment]::SetEnvironmentVariable($name, $previousEnvironment[$name], "Process")
    }
  }
}
