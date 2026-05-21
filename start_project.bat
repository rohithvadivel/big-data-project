@echo off
echo Starting E-Commerce Big Data Project...

REM Setup Environment
call setup_env.bat

echo Starting HDFS...
call start-dfs.cmd

echo Starting YARN...
call start-yarn.cmd

echo Starting Apache Kafka...
start "Apache Kafka" cmd /k "call start_kafka.bat"

echo Starting Backend Server...
start "Backend Server" cmd /k "cd dashboard\server && npm run start"

echo Starting Frontend Client...
start "Frontend Client" cmd /k "cd dashboard\client && npm run dev -- --host"

echo.
echo All services are starting in separate windows.
echo Please wait for them to initialize.
echo.
echo Access Links:
echo - HDFS NameNode: http://localhost:9870
echo - YARN ResourceManager: http://localhost:8088
echo - Frontend: http://localhost:3000 (Check terminal for exact URL if different)
echo - Backend API: http://localhost:5000
echo.
pause

