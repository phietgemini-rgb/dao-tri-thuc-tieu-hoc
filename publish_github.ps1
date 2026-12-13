param(
    [Parameter(Mandatory = $true)]
    [string]$RepoUrl
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ".git")) {
    git init -b main
}

if (-not (git config --local user.name)) {
    git config --local user.name "DaoTriThuc"
}
if (-not (git config --local user.email)) {
    git config --local user.email "daotrithuc@users.noreply.github.com"
}

git add .
$status = git status --porcelain
if ($status) {
    git commit -m "Cap nhat ung dung Dao Tri Thuc Tieu Hoc (Lop 1-5 + Ky nang song)"
}

$existingRemote = git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0 -and $existingRemote) {
    git remote set-url origin $RepoUrl
} else {
    git remote add origin $RepoUrl
}

git branch -M main
git push -u origin main

Write-Host ""
Write-Host "Da day ma nguon len GitHub thanh cong!" -ForegroundColor Green
Write-Host "Hay vao GitHub > Settings > Pages > chon Source = GitHub Actions (hoac Deploy from branch main) de lay link truy cap." -ForegroundColor Cyan
