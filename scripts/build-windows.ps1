# Build Windows installers for HealthCare Manager
# Right-click -> Run with PowerShell, or run from a terminal in this folder.

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

Write-Host ""
Write-Host "HealthCare Manager - Windows build" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Node.js/npm is not installed." -ForegroundColor Red
    Write-Host "Install from https://nodejs.org/ then run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host "Installing dependencies..." -ForegroundColor Gray
npm install
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "Building MSIX package (this may take a few minutes)..." -ForegroundColor Gray
npm run electron:build:msix
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "Done! Your Windows MSIX file is in:" -ForegroundColor Green
Write-Host "  $ProjectRoot\release" -ForegroundColor White
Write-Host ""
Write-Host "Share this with PC users:" -ForegroundColor Cyan
Write-Host "  - HealthCare Manager-*-win-x64.msix" -ForegroundColor White
Write-Host ""
Write-Host "To install on this PC:" -ForegroundColor Cyan
Write-Host "  .\scripts\install-msix.ps1" -ForegroundColor White
Write-Host ""
