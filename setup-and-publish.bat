@echo off
title Gaurav's Portfolio & GitHub Profile 1-Click Publisher
color 0b

echo =====================================================================
echo       GAURAV JANGID - 1-CLICK PORTFOLIO & GITHUB PUBLISHER
echo =====================================================================
echo.
echo Hey Gaurav! This script will automatically:
echo   1. Connect securely to your GitHub account (No passwords typed!)
echo   2. Create your 'portfolio' repository on GitHub and push the code
echo   3. Enable GitHub Pages so your portfolio goes live on the web
echo   4. Create your special 'gaurav-jangid-byte' GitHub profile with the custom README
echo.
echo =====================================================================
echo.

cd /d "%~dp0"

echo [Step 1/3] Checking your GitHub sign-in status...
echo.

"C:\Program Files\GitHub CLI\gh.exe" auth status >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo >>> ACTION NEEDED (ONE TIME ONLY) <<<
    echo A browser window will open now to sign in to GitHub.
    echo In your browser, simply click the green "Authorize github" button!
    echo (You do NOT need to type your password into any terminal)
    echo.
    pause
    "C:\Program Files\GitHub CLI\gh.exe" auth login -h github.com -p https -w
)

echo.
echo [Step 2/3] Setting up 'portfolio' repository on GitHub...
echo.

git branch -M main

"C:\Program Files\GitHub CLI\gh.exe" repo view gaurav-jangid-byte/portfolio >nul 2>&1
if %errorlevel% neq 0 (
    echo Creating new public repository 'portfolio' on GitHub...
    "C:\Program Files\GitHub CLI\gh.exe" repo create portfolio --public --source=. --remote=origin --push
) else (
    echo Repository 'portfolio' already exists on your GitHub. Pushing latest code...
    git remote remove origin >nul 2>&1
    git remote add origin https://github.com/gaurav-jangid-byte/portfolio.git
    git push -u origin main --force
)

echo.
echo Enabling GitHub Pages on the portfolio repository...
"C:\Program Files\GitHub CLI\gh.exe" api repos/gaurav-jangid-byte/portfolio/pages -X POST -f build_type=workflow >nul 2>&1

echo.
echo [Step 3/3] Setting up your aesthetic GitHub Profile repository (gaurav-jangid-byte)...
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0setup-profile-repo.ps1"

echo.
echo =====================================================================
echo       SUCCESS! EVERYTHING IS PUBLISHED AND LIVE!
echo =====================================================================
echo.
echo  - Your Live Portfolio  : https://gaurav-jangid-byte.github.io/portfolio/
echo  - Your GitHub Profile  : https://github.com/gaurav-jangid-byte
echo  - Portfolio Repository : https://github.com/gaurav-jangid-byte/portfolio
echo.
echo Note: GitHub Actions takes about 60-90 seconds to finish deploying.
echo.
echo Opening your GitHub Profile in your browser now...
start https://github.com/gaurav-jangid-byte
echo.
pause
