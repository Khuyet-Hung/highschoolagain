param(
    [string]$SpriteDirectory = (Join-Path $PSScriptRoot '../characters/huy/archive/sources'),
    [string]$OutputName = 'alpha-clean-v001',
    [string]$OutputRoot = (Join-Path $PSScriptRoot '../characters/huy/sprites')
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class HuyAlphaCleanup {
    public static byte[] Read(Bitmap bitmap) {
        var rect = new Rectangle(0, 0, bitmap.Width, bitmap.Height);
        var data = bitmap.LockBits(rect, ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
        try {
            if (data.Stride != bitmap.Width * 4) throw new Exception("Unexpected PNG stride");
            var bytes = new byte[data.Stride * bitmap.Height];
            Marshal.Copy(data.Scan0, bytes, 0, bytes.Length);
            return bytes;
        } finally { bitmap.UnlockBits(data); }
    }

    public static long[] Clean(string source, string target) {
        using (var image = new Bitmap(source)) {
            int w = image.Width, h = image.Height;
            if (w != 1024 || h != 1536) throw new Exception("Unexpected sprite dimensions");
            byte[] original = Read(image);
            byte[] output = (byte[])original.Clone();
            var core = new bool[w * h];
            for (int i = 0; i < core.Length; i++) core[i] = original[i * 4 + 3] >= 240;
            long removed = 0, retainedEdge = 0, unchangedCore = 0;
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    int i = y * w + x;
                    if (core[i]) { unchangedCore++; continue; }
                    if (original[i * 4 + 3] == 0) continue;
                    // Keep a one-pixel antialiased boundary around near-opaque artwork.
                    // Discard diffuse low-alpha haze beyond that boundary; RGB never changes.
                    bool adjacent = false;
                    for (int dy = -1; dy <= 1 && !adjacent; dy++) {
                        for (int dx = -1; dx <= 1; dx++) {
                            int nx = x + dx, ny = y + dy;
                            if (nx >= 0 && nx < w && ny >= 0 && ny < h && core[ny * w + nx]) {
                                adjacent = true; break;
                            }
                        }
                    }
                    if (adjacent) retainedEdge++;
                    else { output[i * 4 + 3] = 0; removed++; }
                }
            }
            using (var clean = new Bitmap(w, h, PixelFormat.Format32bppArgb)) {
                var rect = new Rectangle(0, 0, w, h);
                var data = clean.LockBits(rect, ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
                try { Marshal.Copy(output, 0, data.Scan0, output.Length); }
                finally { clean.UnlockBits(data); }
                clean.Save(target, ImageFormat.Png);
            }
            // Verify the actual saved file, not just the in-memory output.
            using (var saved = new Bitmap(target)) {
                byte[] actual = Read(saved);
                for (int i = 0; i < original.Length; i += 4) {
                    for (int channel = 0; channel < 3; channel++)
                        if (original[i + channel] != actual[i + channel]) throw new Exception("RGB changed");
                    if (core[i / 4] && original[i + 3] != actual[i + 3]) throw new Exception("Core alpha changed");
                    if (actual[i + 3] != output[i + 3]) throw new Exception("Alpha save mismatch");
                }
                if (saved.GetPixel(0, 0).A != 0 || saved.GetPixel(300, 1000).A != 0)
                    throw new Exception("Background transparency check failed");
            }
            return new long[] {removed, retainedEdge, unchangedCore};
        }
    }
}
'@

$sourceDirectory = (Resolve-Path -LiteralPath $SpriteDirectory).Path
$resolvedOutputRoot = (Resolve-Path -LiteralPath $OutputRoot).Path
if ($OutputName -notmatch '^[a-z0-9-]+$') { throw 'OutputName must be a simple directory name' }
$outputDirectory = Join-Path $resolvedOutputRoot $OutputName
if (Test-Path -LiteralPath $outputDirectory) { throw "Output already exists: $outputDirectory" }
$sprites = @(
    @{ Key = 'neutral'; Version = 'v001'; Label = 'Neutral' },
    @{ Key = 'happy'; Version = 'v001'; Label = 'Happy' },
    @{ Key = 'laugh'; Version = 'v002'; Label = 'Laugh' },
    @{ Key = 'surprised'; Version = 'v001'; Label = 'Surprised' },
    @{ Key = 'sad'; Version = 'v001'; Label = 'Sad' },
    @{ Key = 'annoyed'; Version = 'v001'; Label = 'Annoyed' }
)
foreach ($sprite in $sprites) {
    $sprite.File = "huy-sprite-$($sprite.Key)-$($sprite.Version).png"
    if (-not (Test-Path -LiteralPath (Join-Path $sourceDirectory $sprite.File))) { throw "Missing $($sprite.File)" }
}
New-Item -ItemType Directory -Path $outputDirectory | Out-Null
$results = foreach ($sprite in $sprites) {
    $source = Join-Path $sourceDirectory $sprite.File
    $target = Join-Path $outputDirectory $sprite.File
    $sourceHash = (Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash
    $stats = [HuyAlphaCleanup]::Clean($source, $target)
    if ((Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash -ne $sourceHash) { throw 'Source changed' }
    [pscustomobject]@{
        File = $sprite.File; SourceSHA256 = $sourceHash
        OutputSHA256 = (Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash
        Width = 1024; Height = 1536; RemovedHazePixels = $stats[0]
        PreservedBoundaryPixels = $stats[1]; UnchangedCorePixels = $stats[2]
        RGBUnchanged = $true; CoreAlphaUnchanged = $true
        CornerAlpha = 0; ArmGapSampleAlpha = 0
    }
}
$results | ConvertTo-Json -Depth 3 | Set-Content -Encoding utf8 -LiteralPath (Join-Path $outputDirectory 'verification.json')

# Preview only: composite copies over light and dark backgrounds; PNGs remain transparent.
$preview = New-Object System.Drawing.Bitmap(1536, 832)
$graphics = [System.Drawing.Graphics]::FromImage($preview)
$font = New-Object System.Drawing.Font('Arial', 13)
try {
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    for ($row = 0; $row -lt 2; $row++) {
        $color = if ($row -eq 0) { [System.Drawing.Color]::FromArgb(245,241,231) } else { [System.Drawing.Color]::FromArgb(32,39,49) }
        $brush = New-Object System.Drawing.SolidBrush($color)
        try { $graphics.FillRectangle($brush, 0, $row * 416, 1536, 416) } finally { $brush.Dispose() }
        for ($col = 0; $col -lt $sprites.Count; $col++) {
            $sprite = $sprites[$col]
            $image = [System.Drawing.Bitmap]::FromFile((Join-Path $outputDirectory $sprite.File))
            try { $graphics.DrawImage($image, [System.Drawing.Rectangle]::new($col * 256, $row * 416 + 32, 256, 384)) }
            finally { $image.Dispose() }
            $textBrush = if ($row -eq 0) { [System.Drawing.Brushes]::Black } else { [System.Drawing.Brushes]::White }
            $graphics.DrawString($sprite.Label, $font, $textBrush, [single]($col * 256 + 12), [single]($row * 416 + 7))
        }
    }
    $previewDirectory = Join-Path $resolvedOutputRoot '../checks'
    New-Item -ItemType Directory -Path $previewDirectory -Force | Out-Null
    $previewName = if ($OutputName -eq 'alpha-clean-v001') { 'preview-light-dark.png' } else { "$OutputName-light-dark.png" }
    $previewPath = Join-Path $previewDirectory $previewName
    if (Test-Path -LiteralPath $previewPath) { throw "Preview already exists: $previewPath" }
    $preview.Save($previewPath, [System.Drawing.Imaging.ImageFormat]::Png)
} finally { $font.Dispose(); $graphics.Dispose(); $preview.Dispose() }
$results | Format-Table File, RemovedHazePixels, RGBUnchanged, CoreAlphaUnchanged
