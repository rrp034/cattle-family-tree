@echo off
REM Launch Cattle Family Tree Desktop App
REM This script finds and runs the portable version

cd /d "%~dp0"
cd dist\win-unpacked

if exist "Cattle Family Tree.exe" (
    echo Launching Cattle Family Tree...
    start "" "Cattle Family Tree.exe"
) else (
    echo Error: Application not found
    echo Please ensure you have built the app with: npm run build-win
    pause
)
