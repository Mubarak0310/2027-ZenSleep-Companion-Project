@echo off
SETLOCAL EnableDelayedExpansion

:: Set the project directory
SET PROJECT_DIR=%~dp0lumina-your-digital-zen-companion-main\lumina-your-digital-zen-companion-main

:: Check if the project directory exists
if not exist "%PROJECT_DIR%" (
    echo Error: Project directory not found at %PROJECT_DIR%
    pause
    exit /b 1
)

:: Navigate to the project directory
cd /d "%PROJECT_DIR%"

echo.
echo ==========================================
echo    Lumina - Your Digital Zen Companion
echo ==========================================
echo.

:: Check for Node.js
echo Checking for Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed. 
    echo Please install Node.js from https://nodejs.org/ to run this program.
    pause
    exit /b 1
)

:: Check if node_modules exists, if not run npm install
if not exist "node_modules\" (
    echo Dependencies not found. Installing (this may take a minute)...
    call npm install
) else (
    echo Dependencies are already installed.
)

:: Inform the user and start the app
echo.
echo Starting the development server...
echo Once the server is ready, the app will be available at http://localhost:8080
echo.

:: Open browser automatically
start http://localhost:8080

:: Start the dev server
call npm run dev

pause
