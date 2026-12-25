# JPEG -> BMP 24 bit (convert.js czyta BMP); -out: BMP -> JPEG
param($dir,$bmp,$jpg,$q=62)
Add-Type -AssemblyName System.Drawing
if($dir){Get-ChildItem $dir -Filter *.jpg|%{$o=$_.FullName -replace 'jpg$','bmp';if(-not(Test-Path $o)){$i=[System.Drawing.Image]::FromFile($_.FullName);$b=New-Object System.Drawing.Bitmap $i.Width,$i.Height,([System.Drawing.Imaging.PixelFormat]::Format24bppRgb);$g=[System.Drawing.Graphics]::FromImage($b);$g.DrawImage($i,0,0,$i.Width,$i.Height);$g.Dispose();$b.Save($o,[System.Drawing.Imaging.ImageFormat]::Bmp);$b.Dispose();$i.Dispose()}}}
if($bmp){$i=[System.Drawing.Image]::FromFile($bmp);$e=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'};$p=New-Object System.Drawing.Imaging.EncoderParameters 1;$p.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality),([long]$q);$i.Save($jpg,$e,$p);$i.Dispose()}
