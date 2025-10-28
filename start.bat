@echo off
echo ================================================
echo   Consultoria Arquitetônica - Setup
echo ================================================
echo.

echo [1/2] Instalando dependências...
call npm install

echo.
echo [2/2] Iniciando servidor de desenvolvimento...
echo.
echo O site será aberto em: http://localhost:5173/
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

call npm run dev

pause
