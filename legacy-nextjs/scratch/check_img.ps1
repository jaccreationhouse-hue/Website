Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem -Path "client/public/assets" -Recurse -Include *.jpg,*.png
foreach ($f in $files) {
    try {
        $img = [System.Drawing.Image]::FromFile($f.FullName)
        Write-Output "$($f.Name): $($img.Width) x $($img.Height)"
        $img.Dispose()
    } catch {}
}

