@echo off
REM Shaydee Marketing — Autonomous Marketing Agent Launcher
REM Run this manually or via Windows Task Scheduler

set MARKETING_DIR=C:\Users\Adam\Desktop\Shaydee Marketing
set TIMESTAMP=%date:~-4%-%date:~4,2%-%date:~7,2%

REM Create today's output directory
mkdir "%MARKETING_DIR%\pipeline-runs\%TIMESTAMP%" 2>nul

REM Run the marketing orchestrator
claude --dangerously-skip-permissions -p "You are the Marketing Orchestrator. Read your instructions at 'C:\Users\Adam\Desktop\Shaydee Marketing\agents\orchestrator\orchestrator.md', then read MARKETING-PLAN.md and BRAND-CONTEXT.md, and run today's marketing cycle. Write all outputs to pipeline-runs\%TIMESTAMP%\. Today is %TIMESTAMP%." --cwd "%MARKETING_DIR%"

echo.
echo Marketing cycle complete. Check pipeline-runs\%TIMESTAMP%\ for outputs.
echo.

REM Optional: Auto-post drafted social content
REM Uncomment the line below to enable auto-posting after the marketing cycle.
REM To run in dry-run mode first (recommended), use --dry-run flag.
REM To post to a specific platform only, use --platform twitter|reddit|linkedin

REM Default: dry-run all platforms (safe preview)
REM cd /d "%MARKETING_DIR%\posting" && node post.js --date %TIMESTAMP% --dry-run

REM Uncomment below to post for real after the marketing cycle:
REM cd /d "%MARKETING_DIR%\posting" && node post.js --date %TIMESTAMP% --platform all

echo To post today's content manually, run:
echo   cd "%MARKETING_DIR%\posting"
echo   node post.js --date %TIMESTAMP% --dry-run
echo   node post.js --date %TIMESTAMP% --platform all
echo.
pause
