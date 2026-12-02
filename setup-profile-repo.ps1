$ErrorActionPreference = "Continue"
$gh = "C:\Program Files\GitHub CLI\gh.exe"

$username = & $gh api user -q .login
if (-not $username) {
    Write-Host "Could not retrieve GitHub username. Please ensure you are authenticated." -ForegroundColor Red
    exit 1
}

Write-Host "Authenticated as GitHub user: $username" -ForegroundColor Green

# Check if profile repo exists
$repoCheck = & $gh repo view "$username/$username" 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Creating special profile repository: $username/$username ..." -ForegroundColor Cyan
    & $gh repo create "$username/$username" --public --description "Gaurav Jangid | Personal Developer Showcase & Profile"
} else {
    Write-Host "Profile repository $username/$username already exists. Updating README..." -ForegroundColor Cyan
}

# Create temp staging folder to push profile README
$tempDir = Join-Path $env:TEMP "gh-profile-$username"
if (Test-Path $tempDir) { Remove-Item -Recurse -Force $tempDir }
New-Item -ItemType Directory -Path $tempDir -Force | Out-Null

$sourceReadme = Join-Path $PSScriptRoot "github-profile\README.md"
if (-not (Test-Path $sourceReadme)) {
    $sourceReadme = "G:\Projects\Portfolio\github-profile\README.md"
}

Copy-Item $sourceReadme (Join-Path $tempDir "README.md") -Force

Push-Location $tempDir
try {
    git init -b main
    git config user.name "Gaurav Jangid"
    git config user.email "gauravjd0226@gmail.com"
    git add README.md
    git commit -m "feat: setup high-aesthetic personal developer profile README"
    git remote add origin "https://github.com/$username/$username.git"
    git push -u origin main --force
    Write-Host "Successfully updated $username profile README!" -ForegroundColor Green
} catch {
    Write-Host "Error pushing profile README: $_" -ForegroundColor Red
} finally {
    Pop-Location
    Remove-Item -Recurse -Force $tempDir -ErrorAction SilentlyContinue
}
