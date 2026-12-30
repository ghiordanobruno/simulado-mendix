@echo off
setlocal

cd /d "%~dp0"

echo Starting Simulado Mendix server...
echo Project: %CD%
echo.

if not exist "node_modules" (
  where pnpm >nul 2>nul
  if not errorlevel 1 (
    echo Dependencies were not found. Running pnpm install first...
    call pnpm install
  ) else (
    where corepack >nul 2>nul
    if errorlevel 1 (
      echo Dependencies were not found and neither pnpm nor Corepack is available.
      echo Install pnpm, then run this file again.
      echo.
      pause
      exit /b 1
    )

    echo Dependencies were not found. Running Corepack pnpm install first...
    call corepack pnpm install
  )

  if errorlevel 1 (
    echo.
    echo Failed to install dependencies.
    pause
    exit /b 1
  )
)

if not exist "prisma\dev.db" (
  echo Local database was not found. Applying migrations and importing the question bank...
  call "node_modules\.bin\tsx.cmd" scripts\apply-migrations.ts --reset --db=intermediate
  if not errorlevel 1 call "node_modules\.bin\tsx.cmd" scripts\seed-questions.ts intermediate
  if errorlevel 1 (
    echo.
    echo Failed to initialize the local database.
    pause
    exit /b 1
  )
)

if not exist "prisma\advanced.db" (
  echo Advanced database was not found. Creating it and importing the Advanced question bank...
  call "node_modules\.bin\tsx.cmd" scripts\apply-migrations.ts --db=advanced
  if not errorlevel 1 call "node_modules\.bin\tsx.cmd" scripts\seed-questions.ts advanced
  if errorlevel 1 (
    echo.
    echo Failed to initialize the Advanced database.
    pause
    exit /b 1
  )
)

echo.
echo Server will be available at http://localhost:3000
echo Press Ctrl+C in this window to stop it.
echo.

call "node_modules\.bin\next.cmd" dev

echo.
echo Server stopped.
pause
