@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to open this portfolio.
  echo Download the LTS version from https://nodejs.org/ and run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\react-router-dom" (
  echo Setting up the portfolio the first time. This may take a minute.
  call npm install
  if errorlevel 1 (
    echo Setup did not finish. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

for /f %%P in ('powershell -NoProfile -Command "$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0); $listener.Start(); $port = $listener.LocalEndpoint.Port; $listener.Stop(); Write-Output $port"') do set "PORT=%%P"
if not defined PORT (
  echo Could not choose a local preview port.
  pause
  exit /b 1
)

start "Home 6 template preview" /D "%~dp0" cmd /k npm run dev -- --host 127.0.0.1 --port %PORT% --strictPort

echo Waiting for the preview to start...
for /L %%i in (1,1,30) do (
  powershell -NoProfile -Command "try { $response = Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:%PORT%/index-6' -TimeoutSec 1; if ($response.StatusCode -eq 200) { exit 0 } } catch { exit 1 }; exit 1" >nul 2>nul
  if not errorlevel 1 goto openpage
  timeout /t 1 /nobreak >nul
)

echo The preview did not start in time. Check the server window for an error.
pause
exit /b 1

:openpage
start "" "http://127.0.0.1:%PORT%/index-6"
echo Portfolio opened in your browser. Close the server window when you are done.
exit /b 0
