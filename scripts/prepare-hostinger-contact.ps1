#!/usr/bin/env pwsh
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$distRoot = Join-Path $projectRoot 'dist'
$endpoint = Join-Path $projectRoot 'public\api\contact.php'

if (-not (Test-Path -LiteralPath $endpoint -PathType Leaf)) {
    throw "Contact endpoint not found: $endpoint"
}
Push-Location $projectRoot
try {
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) {
        throw "Vite build failed with exit code $LASTEXITCODE."
    }
} finally {
    Pop-Location
}

$distEndpoint = Join-Path $distRoot 'api\contact.php'
if (-not (Test-Path -LiteralPath $distEndpoint -PathType Leaf)) {
    throw "The deploy build is missing $distEndpoint"
}
$distHtaccess = Join-Path $distRoot '.htaccess'
Copy-Item -LiteralPath (Join-Path $projectRoot 'public\.htaccess.example') -Destination $distHtaccess -Force
if (Test-Path -LiteralPath (Join-Path $distRoot '.env') -PathType Leaf) {
    throw 'A .env file must never be included in dist.'
}
if (Get-ChildItem -LiteralPath $distRoot -Force -Recurse -File -Filter '.env' | Select-Object -First 1) {
    throw 'A nested .env file must never be included in dist.'
}

Write-Host 'Contact API deployment files are ready in dist/api (PHP mail() required).'
Write-Host 'Upload dist/* to public_html/ and merge dist/.htaccess with any existing Hostinger rules.'
