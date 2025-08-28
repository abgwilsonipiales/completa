@echo off
echo ===============================================
echo    INICIANDO LOCALHOST - PLATAFORMA LEGAL
echo ===============================================

REM Configurar PATH con todas las rutas posibles de Node.js
set "PATH=%PATH%;C:\Program Files\nodejs"
set "PATH=%PATH%;C:\Program Files (x86)\nodejs"
set "PATH=%PATH%;%USERPROFILE%\AppData\Roaming\npm"
set "PATH=%PATH%;%LOCALAPPDATA%\npm"

echo Verificando Node.js...
"C:\Program Files\nodejs\node.exe" --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js no encontrado en C:\Program Files\nodejs\
    echo Instalando Node.js...
    start /wait "" "%~dp0nodejs-installer.msi" /quiet /norestart
    echo Node.js instalado. Reiniciando script...
    timeout /t 3 >nul
    goto :restart_script
)

echo Node.js encontrado y funcionando

echo Verificando npm...
"C:\Program Files\nodejs\npm.cmd" --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm no encontrado
    pause
    exit /b 1
)

echo npm encontrado y funcionando

echo Instalando dependencias (si es necesario)...
if not exist "node_modules" (
    echo Instalando dependencias del proyecto...
    "C:\Program Files\nodejs\npm.cmd" install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR al instalar dependencias
        pause
        exit /b 1
    )
)

echo ===============================================
echo   INICIANDO SERVIDOR DE DESARROLLO
echo   URL: http://localhost:5173
echo   Presiona Ctrl+C para detener
echo ===============================================

"C:\Program Files\nodejs\npm.cmd" run dev

:restart_script
"%~f0"
