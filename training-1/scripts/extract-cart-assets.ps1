Add-Type -AssemblyName System.Drawing

$sourcePath = Join-Path $PSScriptRoot "..\references\cart-collapsed.png"
$source = [System.Drawing.Bitmap]::FromFile($sourcePath)

$crops = @(
    @{ Name = "cart-desktop.jpg"; X = 261; Y = 330 },
    @{ Name = "cart-laptop.png"; X = 261; Y = 500 }
)

foreach ($crop in $crops) {
    $rectangle = New-Object System.Drawing.Rectangle($crop.X, $crop.Y, 120, 120)
    $result = $source.Clone($rectangle, $source.PixelFormat)
    $outputPath = Join-Path $PSScriptRoot "..\public\assets\$($crop.Name)"
    if ($crop.Name.EndsWith(".jpg")) {
        $result.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    } else {
        $result.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    }
    $result.Dispose()
}

$source.Dispose()

$avatarSource = [System.Drawing.Bitmap]::FromFile($sourcePath)
$avatarRectangle = New-Object System.Drawing.Rectangle(1624, 72, 36, 36)
$avatar = $avatarSource.Clone($avatarRectangle, $avatarSource.PixelFormat)
$avatar.Save((Join-Path $PSScriptRoot "..\public\assets\avatar.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$avatar.Dispose()
$avatarSource.Dispose()
