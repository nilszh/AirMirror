# Draws private/contact.txt (UTF-8, one line per row) as private/contact.png.
# Both files are ignored by git. Run on Windows: powershell -ExecutionPolicy Bypass -File make-contact-image.ps1
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$dir = Join-Path $PSScriptRoot 'private'
$lines = @(Get-Content (Join-Path $dir 'contact.txt') -Encoding UTF8)
# Twice the displayed size (420 px wide), for sharp text on high-DPI screens.
$bmp = New-Object System.Drawing.Bitmap 840, (80 + 56 * $lines.Count)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.Color]::White)
$g.TextRenderingHint = 'AntiAliasGridFit'
$font = New-Object System.Drawing.Font 'Segoe UI', 34, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
$brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(16, 24, 32))
$y = 40
foreach ($line in $lines) {
    if ($g.MeasureString($line, $font).Width -gt 770) { throw 'A line is too long for the image. Split it.' }
    $g.DrawString($line, $font, $brush, 36, $y)
    $y += 56
}
$bmp.Save((Join-Path $dir 'contact.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
