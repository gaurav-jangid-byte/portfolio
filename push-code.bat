@echo off
title Push Portfolio to GitHub
color 0a
echo ==========================================================
echo        PUSHING PORTFOLIO TO GITHUB (gaurav-jangid-byte/portfolio)
echo ==========================================================
echo.
cd /d "G:\Projects\Portfolio"

echo Checking remote...
git remote remove origin 2>nul
git remote add origin https://github.com/gaurav-jangid-byte/portfolio.git
git branch -M main

echo Pushing code to https://github.com/gaurav-jangid-byte/portfolio...
echo.
git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo ==========================================================
    echo   SUCCESS! Your portfolio code is uploaded to GitHub!
    echo ==========================================================
    echo.
    echo Now enable GitHub Pages in your repo settings:
    echo 1. Go to: https://github.com/gaurav-jangid-byte/portfolio/settings/pages
    echo 2. Under 'Source', choose 'GitHub Actions'
    echo.
    echo Your site will be live at: https://gaurav-jangid-byte.github.io/portfolio/
) else (
    echo.
    echo [NOTE] If you saw an error above, please make sure you clicked:
    echo https://github.com/new?name=portfolio
    echo and clicked "Create repository" first!
)
echo.
pause
