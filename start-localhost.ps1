# Script para iniciar localhost sin errores
Write-Host "=== INICIANDO PLATAFORMA LEGAL EN LOCALHOST ===" -ForegroundColor Green

# Configurar PATH con las rutas comunes de Node.js
$nodePaths = @(
    "C:\Program Files\nodejs",
    "C:\Program Files (x86)\nodejs", 
    "$env:USERPROFILE\AppData\Roaming\npm",
    "$env:LOCALAPPDATA\npm"
)

foreach ($path in $nodePaths) {
    if (Test-Path $path) {
        $env:PATH = "$path;$env:PATH"
        Write-Host "Agregado al PATH: $path" -ForegroundColor Yellow
    }
}

# Refrescar variables de entorno
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVer = & node --version 2>$null
    Write-Host "Node.js encontrado: $nodeVer" -ForegroundColor Green
} catch {
    Write-Host "Node.js no encontrado. Instalando..." -ForegroundColor Red
    
    # Descargar e instalar Node.js si no existe
    $nodeUrl = "https://nodejs.org/dist/v20.11.0/node-v20.11.0-x64.msi"
    $installer = "$env:TEMP\nodejs.msi"
    
    Write-Host "Descargando Node.js..." -ForegroundColor Yellow
    Invoke-WebRequest -Uri $nodeUrl -OutFile $installer -UseBasicParsing
    
    Write-Host "Instalando Node.js..." -ForegroundColor Yellow  
    Start-Process msiexec -ArgumentList "/i `"$installer`" /quiet /norestart" -Wait
    
    # Actualizar PATH después de instalación
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    
    Remove-Item $installer -Force
    Write-Host "Node.js instalado correctamente" -ForegroundColor Green
}

Write-Host "Verificando npm..." -ForegroundColor Yellow
try {
    $npmVer = & npm --version 2>$null
    Write-Host "npm encontrado: $npmVer" -ForegroundColor Green
} catch {
    Write-Host "Error: npm no encontrado después de la instalación" -ForegroundColor Red
    Write-Host "Por favor reinicie PowerShell como administrador" -ForegroundColor Yellow
    Read-Host "Presione Enter para continuar..."
    return
}

# Verificar dependencias
Write-Host "Verificando dependencias..." -ForegroundColor Yellow
if (!(Test-Path "node_modules")) {
    Write-Host "Instalando dependencias..." -ForegroundColor Yellow
    & npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Error al instalar dependencias" -ForegroundColor Red
        return
    }
}

# Iniciar servidor de desarrollo
Write-Host "Iniciando servidor de desarrollo..." -ForegroundColor Green
Write-Host "La aplicación estará disponible en: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Presiona Ctrl+C para detener el servidor" -ForegroundColor Yellow

& npm run dev
