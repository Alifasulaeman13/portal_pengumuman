@echo off
echo ========================================
echo   Sistem Pengumuman Digital - Setup
echo ========================================
echo.

echo [1/4] Building Docker containers...
docker-compose up -d --build

echo.
echo [2/4] Waiting for MySQL to be ready...
timeout /t 10 /nobreak

echo.
echo [3/4] Running database migrations and seeders...
docker exec -it api_pengumuman php artisan migrate:fresh --seed

echo.
echo [4/4] Creating storage link...
docker exec -it api_pengumuman php artisan storage:link

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Access your application:
echo - Frontend (Next.js): http://localhost:3000
echo - Backend API: http://localhost:8000
echo - phpMyAdmin: http://localhost:8080
echo - Asset Storage: http://localhost:8081
echo.
echo Press any key to exit...
pause > nul
