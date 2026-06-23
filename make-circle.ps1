Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Image]::FromFile("d:\Sarfaraz\public\logo.png")
$minDim = [Math]::Min($src.Width, $src.Height)
$bmp = New-Object System.Drawing.Bitmap($minDim, $minDim)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.Color]::Transparent)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$path.AddEllipse(0, 0, $minDim, $minDim)
$g.SetClip($path)

$x = ($minDim - $src.Width) / 2
$y = ($minDim - $src.Height) / 2
$g.DrawImage($src, $x, $y, $src.Width, $src.Height)

$bmp.Save("d:\Sarfaraz\public\logo-circle.png", [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$bmp.Dispose()
$src.Dispose()
