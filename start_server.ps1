# start_server.ps1 - Lanza el servidor de desarrollo de TNG Shops
# Portable: funciona desde cualquier ubicación gracias a $PSScriptRoot
$ProjectRoot = $PSScriptRoot
Start-Process -NoNewWindow -FilePath "npx.cmd" -ArgumentList "vite", "--host", "0.0.0.0", "--port", "3000" -WorkingDirectory $ProjectRoot

