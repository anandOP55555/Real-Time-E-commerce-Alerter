@echo off
echo ========================================================
echo       HERD BEHAVIOR ALERTER - RECRUITER DEMO
echo ========================================================
echo.
echo Starting all Docker containers...
docker-compose up -d

echo.
echo Wait a few seconds for Kafka and endpoints to initialize...
timeout /t 10 /nobreak > NUL

echo.
echo Clearing previous session data from Redis...
docker exec redis redis-cli flushall

echo.
echo Launching the Real-Time Traffic Simulation...
echo (This will generate baseline traffic and a viral spike)
start cmd /k "python simulate_traffic.py"

echo.
echo ========================================================
echo SUCCESS! The Herd Behavior Alerter is now running live.
echo.
echo View the Live Dashboard at:   http://localhost
echo View the Backend API at:      http://localhost:8000/docs
echo ========================================================
echo.
echo Opening browser automatically...
start http://localhost
pause
