@echo off
title Launching ZenSleep-Mindfulness-App (Batch 2)
echo ==========================================================================
echo  AUTO-INSTALLER AND LAUNCHER: ZenSleep-Mindfulness-App
echo ==========================================================================
cd /d "%~dp0"
echo.
echo [1/2] Checking and Installing Dependencies...
if exist requirements.txt (
    echo Installing Python packages from requirements.txt...
    python -m pip install -r requirements.txt --quiet --no-warn-script-location
)
echo.
echo [2/2] Launching Application on http://localhost:8503 ...
echo ==========================================================================
python -m streamlit run app.py --server.port 8503
pause
