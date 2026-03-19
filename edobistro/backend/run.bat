@echo off
REM Script para rodar o backend - Windows
REM Uso: run.bat   ou   run.bat migrate

cd /d "%~dp0"

if not exist ".env" (
    echo Arquivo .env nao encontrado. Copiando de .env.example...
    copy ".env.example" ".env"
    echo Edite o arquivo .env com usuario/senha do MySQL.
)

if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
) else (
    echo Ambiente virtual nao encontrado. Execute: python -m venv venv
    echo Depois: pip install -r requirements.txt
    pause
    exit /b 1
)

set FLASK_APP=app
set FLASK_ENV=development

if /i "%1"=="migrate" (
    echo Aplicando migrations no banco edo...
    flask db upgrade
    if errorlevel 1 (
        echo Erro ao aplicar migrations. Verifique MySQL e banco edo no phpMyAdmin.
        pause
        exit /b 1
    )
)

echo Iniciando servidor em http://localhost:5000
echo API: http://localhost:5000/api  ^|  Health: http://localhost:5000/health
python app.py
pause
