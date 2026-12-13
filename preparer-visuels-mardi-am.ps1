$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$manifest = Get-Content -Raw (Join-Path $root 'assets/manifest-mardi-am.json') | ConvertFrom-Json
$failed = @()
foreach ($entry in $manifest.PSObject.Properties) {
  $target = Join-Path (Join-Path $root 'assets') $entry.Name
  try {
    Invoke-WebRequest -Uri $entry.Value -OutFile "$target.tmp" -TimeoutSec 30 -UserAgent 'MissionNumeriquePedagogie/1.0' -ErrorAction Stop
    Move-Item -Force "$target.tmp" $target
    Write-Host "OK : $($entry.Name)"
  } catch {
    Remove-Item "$target.tmp" -ErrorAction SilentlyContinue
    Write-Warning "Impossible de télécharger $($entry.Name) : $_"
    $failed += $entry.Name
  }
}
if ($failed.Count -gt 0) { Write-Warning 'Certains visuels restent indisponibles. Consultez SOURCES-MARDI-AM.md.'; exit 1 }
