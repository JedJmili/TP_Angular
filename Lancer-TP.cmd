@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Installer Node.js compatible Angular 20.3 avant de lancer le TP.
 pause
 exit /b 1
)
if not exist "node_modules\@angular\cli\bin\ng.js" (
 call npm ci
 if errorlevel 1 (
  echo Echec de l'installation. Verifier la connexion Internet et la version de Node.js.
  pause
  exit /b 1
 )
)
echo Ouvrir http://localhost:4200 dans votre navigateur.
call npm start
endlocal
