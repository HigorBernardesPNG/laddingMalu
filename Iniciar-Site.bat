@echo off
setlocal
cd /d "%~dp0"
title Maria Luiza Munhoz - Iniciar Site

echo ==============================================
echo   Maria Luiza Munhoz - Ambiente local
 echo ==============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERRO] Node.js nao foi encontrado no PATH.
    echo Instale ou corrija o Node.js antes de continuar.
    pause
    exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
    echo [ERRO] npm nao foi encontrado no PATH.
    pause
    exit /b 1
)

if not exist "package.json" (
    echo [ERRO] package.json nao encontrado.
    echo Coloque este arquivo .bat na pasta raiz do projeto.
    pause
    exit /b 1
)

echo Node encontrado:
node -v
echo npm encontrado:
npm -v
echo.

if not exist "node_modules\.bin\next.cmd" (
    echo [1/2] Dependencias locais ainda nao estao instaladas.
    echo Instalando automaticamente pelo package-lock.json...
    echo Voce NAO precisa instalar o Next.js globalmente.
    echo.

    if exist "package-lock.json" (
        call npm ci
    ) else (
        call npm install
    )

    if errorlevel 1 (
        echo.
        echo [ERRO] Nao foi possivel instalar as dependencias do projeto.
        pause
        exit /b 1
    )
) else (
    echo [1/2] Dependencias ja instaladas. Nada para baixar.
)

echo.
echo [2/2] Iniciando o site em http://localhost:3000

echo O servidor sera aberto em uma nova janela.
start "Servidor - Maria Luiza Munhoz" cmd /k "cd /d \"%~dp0\" && npm run dev"

echo Aguardando o site responder...
:WAIT_SITE
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri 'http://localhost:3000' -TimeoutSec 2; exit 0 } catch { exit 1 }" >nul 2>nul
if errorlevel 1 (
    timeout /t 2 /nobreak >nul
    goto WAIT_SITE
)

start "" "http://localhost:3000"
echo.
echo Site aberto no navegador.
echo Para encerrar, feche a janela 'Servidor - Maria Luiza Munhoz'.
timeout /t 3 /nobreak >nul
exit /b 0
