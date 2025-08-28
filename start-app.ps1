# Script de inicio rapido para la aplicacion del Abogado Wilson Ipiales
# Ejecutar como administrador en PowerShell

Write-Host "Iniciando Sistema Legal del Abogado Wilson Ipiales..." -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Blue

# Verificar si Node.js esta instalado
Write-Host "Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js no esta instalado" -ForegroundColor Red
    Write-Host "Instalando Node.js automaticamente..." -ForegroundColor Yellow
    
    # Ejecutar script de instalacion
    if (Test-Path "install-nodejs.ps1") {
        & .\install-nodejs.ps1
    } else {
        Write-Host "Script de instalacion no encontrado" -ForegroundColor Red
        Write-Host "Descargue Node.js manualmente desde: https://nodejs.org/" -ForegroundColor Cyan
        pause
        exit 1
    }
}

# Verificar si npm esta disponible
Write-Host "Verificando npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "npm encontrado: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "npm no esta disponible" -ForegroundColor Red
    Write-Host "Reinicie PowerShell despues de instalar Node.js" -ForegroundColor Cyan
    pause
    exit 1
}

# Verificar dependencias
Write-Host "Verificando dependencias..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "Dependencias encontradas" -ForegroundColor Green
} else {
    Write-Host "Instalando dependencias..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Error al instalar dependencias" -ForegroundColor Red
        pause
        exit 1
    }
}

# Verificar archivo de configuracion
Write-Host "Verificando configuracion..." -ForegroundColor Yellow
if (Test-Path ".env.local") {
    Write-Host "Archivo de configuracion encontrado" -ForegroundColor Green
} else {
    Write-Host "Archivo .env.local no encontrado" -ForegroundColor Yellow
    Write-Host "Cree el archivo .env.local con las variables necesarias" -ForegroundColor Cyan
    Write-Host "Ejemplo de configuracion:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "# Supabase Configuration" -ForegroundColor Gray
    Write-Host "SUPABASE_URL=https://tu-proyecto.supabase.co" -ForegroundColor Gray
    Write-Host "SUPABASE_KEY=tu-clave-anonima-supabase" -ForegroundColor Gray
    Write-Host ""
    Write-Host "# Database Configuration" -ForegroundColor Gray
    Write-Host "DATABASE_URL=postgresql://usuario:password@localhost:5432/abogado_db" -ForegroundColor Gray
    Write-Host ""
    Write-Host "# JWT Configuration" -ForegroundColor Gray
    Write-Host "JWT_SECRET=tu-clave-secreta-jwt-super-segura" -ForegroundColor Gray
    Write-Host ""
}

# Generar cliente Prisma si es necesario
Write-Host "Verificando base de datos..." -ForegroundColor Yellow
if (Test-Path "prisma") {
    Write-Host "Generando cliente Prisma..." -ForegroundColor Yellow
    npx prisma generate
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Advertencia: No se pudo generar el cliente Prisma" -ForegroundColor Yellow
    } else {
        Write-Host "Cliente Prisma generado" -ForegroundColor Green
    }
}

# Iniciar aplicacion
Write-Host "Iniciando aplicacion..." -ForegroundColor Green
Write-Host "La aplicacion estara disponible en: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Dashboard Admin: http://localhost:3000/dashboard/admin" -ForegroundColor Cyan
Write-Host "Dashboard Cliente: http://localhost:3000/dashboard/client" -ForegroundColor Cyan
Write-Host ""
Write-Host "Presione Ctrl+C para detener la aplicacion" -ForegroundColor Yellow
Write-Host ""

# Iniciar servidor de desarrollo
npm run dev

# Si llegamos aqui, la aplicacion se detuvo
Write-Host ""
Write-Host "Aplicacion detenida" -ForegroundColor Red
Write-Host "Para reiniciar, ejecute este script nuevamente" -ForegroundColor Cyan
pause
