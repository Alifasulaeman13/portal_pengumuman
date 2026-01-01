@echo off
echo ========================================
echo   Starting Sistem Pengumuman Digital
echo ========================================
echo.

docker-compose up -d

echo.
echo ========================================
echo   All services started!
echo ========================================
echo.
echo Access your application:
echo - Frontend (Next.js): http://localhost:3000
echo - Backend API: http://localhost:8000
echo - phpMyAdmin: http://localhost:8080
echo - Asset Storage: http://localhost:8081
echo.
echo To view logs: docker-compose logs -f
echo To stop: run stop.bat
echo.
pause
