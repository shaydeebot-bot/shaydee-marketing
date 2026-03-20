@echo off
REM Creates a Windows Task Scheduler task to run marketing daily at 9 AM
REM Run this once as Administrator

echo Creating daily marketing task...

schtasks /create /tn "ShaydeeMarketing" /tr "cmd /c \"C:\Users\Adam\Desktop\Shaydee Marketing\run-marketing.cmd\"" /sc daily /st 09:00 /f

echo.
echo Task created! Shaydee Marketing will run daily at 9:00 AM.
echo.
echo To verify: schtasks /query /tn "ShaydeeMarketing"
echo To delete:  schtasks /delete /tn "ShaydeeMarketing" /f
echo To run now: schtasks /run /tn "ShaydeeMarketing"
echo.
pause
