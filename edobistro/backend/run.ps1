# Script para rodar o backend - Windows PowerShell
# Uso: .\run.ps1   ou   .\run.ps1 -Migrate  (aplica migrations antes de subir)

param([switch]$Migrate)

Set-Location $PSScriptRoot

if (-not (Test-Path ".env")) {
    Write-Host "Arquivo .env nao encontrado. Copiando de .env.example..."
    Copy-Item ".env.example" ".env"
    Write-Host "Edite o arquivo .env com usuario/senha do MySQL e salve."
}

if (Test-Path "venv\Scripts\Activate.ps1") {
    & "venv\Scripts\Activate.ps1"
} else {
    Write-Host "Ambiente virtual nao encontrado. Execute: python -m venv venv   e   pip install -r requirements.txt"
    exit 1
}

$env:FLASK_APP = "app"
$env:FLASK_ENV = "development"

if ($Migrate) {
    Write-Host "Aplicando migrations no banco edo..."
    flask db upgrade
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Erro ao aplicar migrations. Verifique se o MySQL esta rodando e o banco 'edo' existe no phpMyAdmin."
        exit 1
    }
}

Write-Host "Iniciando servidor em http://localhost:5000"
Write-Host "API: http://localhost:5000/api  |  Health: http://localhost:5000/health"
python app.py
