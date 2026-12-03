@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
py -3 Jouer.py
goto finished
:python
where python >nul 2>nul
if errorlevel 1 goto missing
python Jouer.py
goto finished
:missing
echo Installez Python 3.8 ou plus recent depuis python.org, puis relancez ce fichier.
pause
exit /b 1
:finished
if errorlevel 1 pause
