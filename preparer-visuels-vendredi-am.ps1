$ErrorActionPreference = 'Stop'
$dest = Join-Path $PSScriptRoot 'assets/vendredi-ab-wikimedia.png'
try {
    Invoke-WebRequest -Uri 'https://upload.wikimedia.org/wikipedia/commons/6/68/A-B_testing_simple_example.png' -UserAgent 'MissionNumeriqueEducationalKit/1.0' -OutFile "$dest.tmp"
    Move-Item -Force "$dest.tmp" $dest
    Write-Host "Visuel récupéré : $dest"
} catch {
    Remove-Item "$dest.tmp" -ErrorAction SilentlyContinue
    Write-Warning "Visuel non disponible : utiliser les schémas locaux. $_"
}
