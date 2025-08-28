@echo off
echo Iniciando servidor de desarrollo...

REM Agregar Node.js al PATH
set "PATH=%PATH%;C:\Program Files\nodejs;C:\Users\%USERNAME%\AppData\Roaming\npm"

REM Verificar Node.js
echo Verificando Node.js...
node --version
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js no encontrado
    echo Reinicie PowerShell o su terminal y vuelva a intentar
    pause
    exit /b 1
)

REM Verificar npm
echo Verificando npm...
npm --version
if %ERRORLEVEL% NEQ 0 (
    echo Error: npm no encontrado
    pause
    exit /b 1
)

REM Instalar dependencias si no existen
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

REM Iniciar servidor de desarrollo
echo Iniciando aplicacion en http://localhost:5173
npm run dev

pause
