@echo off
echo =======================================
echo Pushing changes to GitHub...
echo =======================================
git add .
git commit -m "Update: %date% %time%"
git push origin main
echo.
echo =======================================
echo Done! Changes pushed to GitHub.
echo =======================================
pause
