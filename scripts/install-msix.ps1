# Install HealthCare Manager from an .msix file (run on the Windows PC)
param(
    [string]$MsixPath = ""
)

if (-not $MsixPath) {
    $MsixPath = Join-Path $PSScriptRoot "..\release\HealthCare Manager-0.0.1-win-x64.msix"
}

if (-not (Test-Path $MsixPath)) {
    Write-Host "MSIX not found: $MsixPath" -ForegroundColor Red
    Write-Host "Pass the path: .\scripts\install-msix.ps1 -MsixPath `"C:\Downloads\YourApp.msix`"" -ForegroundColor Yellow
    exit 1
}

Write-Host "Installing: $MsixPath" -ForegroundColor Cyan
Add-AppxPackage -Path $MsixPath
Write-Host "Installed. Open 'HealthCare Manager' from the Start menu." -ForegroundColor Green
