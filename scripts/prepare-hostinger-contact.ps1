#!/usr/bin/env pwsh
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$publicRoot = Join-Path $projectRoot 'public'
$apiSource = Join-Path $projectRoot 'public\api'
$apiConfig = Join-Path $apiSource 'composer.json'
$apiEndpoint = Join-Path $apiSource 'contact.php'
$apiAutoload = Join-Path $apiSource 'vendor\autoload.php'
$distApi = Join-Path $projectRoot 'dist\api'
$distRoot = Join-Path $projectRoot 'dist'

if (-not (Test-Path -LiteralPath $apiEndpoint -PathType Leaf)) {
    throw "Contact endpoint not found: $apiEndpoint"
}
if (-not (Test-Path -LiteralPath $apiConfig -PathType Leaf)) {
    throw "Composer manifest not found: $apiConfig"
}
if (@(
    (Join-Path $publicRoot 'contact-config.php'),
    (Join-Path $apiSource 'contact-config.php'),
    (Join-Path $distRoot 'contact-config.php'),
    (Join-Path $distApi 'contact-config.php')
) | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf }) {
    throw 'SMTP configuration must stay outside public/api and dist/api.'
}

$manifest = Get-Content -LiteralPath $apiConfig -Raw | ConvertFrom-Json
if (-not $manifest.require.'phpmailer/phpmailer') {
    throw 'The API Composer manifest does not declare PHPMailer.'
}

Push-Location $apiSource
try {
    & composer install --no-dev --prefer-dist --optimize-autoloader
    if ($LASTEXITCODE -ne 0) {
        $installExitCode = $LASTEXITCODE
        $installedMetadataPath = Join-Path $apiSource 'vendor\composer\installed.json'
        $mailerSourcePath = Join-Path $apiSource 'vendor\phpmailer\phpmailer\src\PHPMailer.php'
        if (-not (Test-Path -LiteralPath $apiAutoload -PathType Leaf) -or
            -not (Test-Path -LiteralPath $mailerSourcePath -PathType Leaf) -or
            -not (Test-Path -LiteralPath $installedMetadataPath -PathType Leaf)) {
            throw "Composer install failed with exit code $installExitCode and no complete PHPMailer installation is available. Run this script where Packagist is reachable, or run composer install in public_html/api over SSH."
        }

        $installed = Get-Content -LiteralPath $installedMetadataPath -Raw | ConvertFrom-Json
        $mailerPackage = $installed.packages | Where-Object { $_.name -eq 'phpmailer/phpmailer' } | Select-Object -First 1
        $constraint = [string] $manifest.require.'phpmailer/phpmailer'
        if (-not $mailerPackage -or $constraint -notmatch '^\^(\d+)\.(\d+)') {
            throw 'Composer install failed and the existing PHPMailer version cannot be verified against composer.json.'
        }
        $minimumVersion = [Version]::new([int] $Matches[1], [int] $Matches[2], 0)
        $installedVersion = [Version] (($mailerPackage.version -replace '^v', '').Split('+')[0])
        if ($installedVersion.Major -ne $minimumVersion.Major -or $installedVersion -lt $minimumVersion) {
            throw "Composer install failed and installed PHPMailer $($mailerPackage.version) does not satisfy $constraint."
        }

        Write-Warning 'Packagist could not be reached; rebuilding autoload files from the already installed, constraint-compatible PHPMailer package.'
        & composer dump-autoload --no-dev --optimize
        if ($LASTEXITCODE -ne 0) {
            throw "Composer autoloader generation failed with exit code $LASTEXITCODE."
        }
    }
} finally {
    Pop-Location
}

foreach ($requiredFile in @(
    $apiAutoload,
    (Join-Path $apiSource 'vendor\phpmailer\phpmailer\src\PHPMailer.php'),
    (Join-Path $apiSource 'vendor\composer\autoload_real.php')
)) {
    if (-not (Test-Path -LiteralPath $requiredFile -PathType Leaf)) {
        throw "Composer completed but a required PHPMailer deployment file is missing: $requiredFile"
    }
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

foreach ($requiredFile in @(
    (Join-Path $distApi 'contact.php'),
    (Join-Path $distApi 'composer.json'),
    (Join-Path $distApi 'vendor\autoload.php'),
    (Join-Path $distApi 'vendor\phpmailer\phpmailer\src\PHPMailer.php'),
    (Join-Path $distApi 'vendor\composer\autoload_real.php')
)) {
    if (-not (Test-Path -LiteralPath $requiredFile -PathType Leaf)) {
        throw "The deploy build is incomplete; required file is missing: $requiredFile"
    }
}

Write-Host 'Contact API deployment files are ready in dist/api.'
Write-Host 'Transfer dist/* to public_html/; keep contact-config.php outside public_html.'
