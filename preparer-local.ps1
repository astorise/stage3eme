$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$manifest = Get-Content 'assets/manifest.json' -Raw | ConvertFrom-Json
foreach ($entry in $manifest.PSObject.Properties) {
  try { Invoke-WebRequest -Uri $entry.Value -OutFile (Join-Path 'assets' $entry.Name) -ErrorAction Stop; Write-Host "OK $($entry.Name)" }
  catch { Write-Warning "Visuel non récupéré : $($entry.Name) — le diaporama utilisera son lien distant ou un texte." }
}
$base = 'https://cdn.jsdelivr.net/npm/reveal.js@5.2.1/'
$paths = @('dist/reset.css','dist/reveal.css','dist/theme/white.css','dist/theme/fonts/source-sans-pro/source-sans-pro.css','dist/theme/fonts/source-sans-pro/source-sans-pro-regular.woff','dist/theme/fonts/source-sans-pro/source-sans-pro-semibold.woff','dist/theme/fonts/source-sans-pro/source-sans-pro-italic.woff','dist/theme/fonts/source-sans-pro/source-sans-pro-semibolditalic.woff','dist/reveal.js','plugin/markdown/markdown.js','plugin/notes/notes.js')
# Le thème personnalisé utilise Arial ; les polices optionnelles ne sont pas nécessaires.
foreach ($path in $paths) {
  $target = Join-Path 'vendor/reveal' $path
  New-Item -ItemType Directory -Force (Split-Path $target) | Out-Null
  try { Invoke-WebRequest -Uri ($base + $path) -OutFile $target -ErrorAction Stop }
  catch { if($path -notmatch '/fonts/') { throw } else { Write-Warning "Police optionnelle : $path" } }
}
$html = Get-Content 'presentation.html' -Raw
$html = $html.Replace($base, 'vendor/reveal/')
Set-Content -Path 'presentation.html' -Value $html -Encoding UTF8
Write-Host 'Reveal.js local prêt. Lancer : python -m http.server 8000'
