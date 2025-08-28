# Script para instalar Node.js automáticamente
Write-Host "Instalando Node.js..." -ForegroundColor Green

# Descargar Node.js
$nodeVersion = "20.11.0"
$nodeUrl = "https://nodejs.org/dist/v$nodeVersion/node-v$nodeVersion-x64.msi"
$nodeInstaller = "$env:TEMP\nodejs-installer.msi"

Write-Host "Descargando Node.js v$nodeVersion..." -ForegroundColor Yellow
try {
    Invoke-WebRequest -Uri $nodeUrl -OutFile $nodeInstaller -UseBasicParsing
    Write-Host "Descarga completada" -ForegroundColor Green
} catch {
    Write-Host "Error al descargar Node.js: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Instalar Node.js
Write-Host "Instalando Node.js..." -ForegroundColor Yellow
try {
    Start-Process -FilePath "msiexec.exe" -ArgumentList "/i `"$nodeInstaller`" /quiet /norestart" -Wait
    Write-Host "Instalación completada" -ForegroundColor Green
} catch {
    Write-Host "Error al instalar Node.js: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Limpiar archivo temporal
Remove-Item $nodeInstaller -Force

# Verificar instalación
Write-Host "Verificando instalación..." -ForegroundColor Yellow
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

try {
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "Node.js instalado correctamente: $nodeVersion" -ForegroundColor Green
    Write-Host "npm instalado correctamente: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "Error al verificar la instalación. Intente reiniciar PowerShell." -ForegroundColor Red
}

Write-Host "Instalación completada. Reinicie PowerShell para usar Node.js." -ForegroundColor Green
