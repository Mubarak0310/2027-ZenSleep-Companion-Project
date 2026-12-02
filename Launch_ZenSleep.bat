@echo off
title Launch ZenSleep Companion
echo ==========================================================================
echo  LAUNCHING ZENSLEEP COMPANION (2027 PREVIEW)
echo ==========================================================================
cd /d "%~dp0ZenSleep-Mindfulness-App"
python -m streamlit run app.py --server.port 8503
pause
