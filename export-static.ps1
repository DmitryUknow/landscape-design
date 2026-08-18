$ErrorActionPreference = "Stop"

$project = "C:\Users\Dima\Desktop\landscape_design"
$siteUrl = "http://localhost:3000"
$outputDir = Join-Path $project "docs"

New-Item -ItemType Directory -Path $outputDir -Force | Out-Null

$html = (Invoke-WebRequest -UseBasicParsing "$siteUrl/").Content
$compiledCss = Get-ChildItem -Path (Join-Path $project 'dist\client\_next\static\css') -Filter '*.css' |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 1
if (-not $compiledCss) { throw 'Compiled CSS was not found. Run npm run build first.' }
$css = [System.IO.File]::ReadAllText($compiledCss.FullName)

$html = $html -replace '<link rel="stylesheet"[^>]+/>', "<style>$css</style>"
$html = $html -replace '<link rel="modulepreload"[^>]+/?>', ''
$html = $html -replace '<script[^>]*>[\s\S]*?</script>', ''
$html = $html -replace 'href="/favicon.svg"', 'href="favicon.svg"'

$prompt = 'Изучи фотографии, топоплан и анкету заказчика. Составь паспорт участка: условия, ограничения, возможности, недостающие данные и вопросы до начала эскизного проектирования. Не придумывай отсутствующие размеры и отметки.'
$escapedPrompt = $prompt.Replace('`', '\`')
$copyScript = @"
<script>
document.addEventListener('DOMContentLoaded', function () {
  var button = document.querySelector('.prompt-top button');
  if (!button) return;
  button.addEventListener('click', async function () {
    await navigator.clipboard.writeText(`$escapedPrompt`);
    button.textContent = 'Скопировано';
    setTimeout(function () { button.textContent = 'Копировать'; }, 1800);
  });
});
</script>
"@
$html = $html -replace '</body>', "$copyScript</body>"

[System.IO.File]::WriteAllText((Join-Path $outputDir 'index.html'), $html, [System.Text.UTF8Encoding]::new($false))
Copy-Item -LiteralPath (Join-Path $project 'public\favicon.svg') -Destination (Join-Path $outputDir 'favicon.svg') -Force
[System.IO.File]::WriteAllText((Join-Path $outputDir '.nojekyll'), '', [System.Text.UTF8Encoding]::new($false))
