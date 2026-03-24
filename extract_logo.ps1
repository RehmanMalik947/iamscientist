
$iconsFile = 'D:\Robx\iamscientist\src\assets\icons\Icons.js'
$content = Get-Content $iconsFile -Raw

$match = [regex]::Match($content, 'href="data:image/png;base64,([^"]+)"')
if ($match.Success) {
    $b64 = $match.Groups[1].Value
    $bytes = [Convert]::FromBase64String($b64)
    $outDir = 'D:\Robx\iamscientist\src\assets\images'
    New-Item -ItemType Directory -Force -Path $outDir | Out-Null
    $outPath = Join-Path $outDir 'logo.png'
    [IO.File]::WriteAllBytes($outPath, $bytes)
    $size = (Get-Item $outPath).Length
    Write-Host "Saved PNG: $size bytes at $outPath"
} else {
    Write-Host "No base64 PNG match found in Icons.js"
}
