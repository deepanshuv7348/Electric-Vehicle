@echo off
echo 🚀 EV Analytics Dashboard - Live Deployment
echo ==========================================
echo.

echo ✅ Building production version...
call npm run build

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Build failed! Please check for errors.
    pause
    exit /b 1
)

echo ✅ Build completed successfully!
echo.
echo 🌐 Ready to deploy! Choose your method:
echo.
echo 1. Drag & Drop: Go to netlify.com and drag the 'build' folder
echo 2. CLI Deploy: Run 'netlify deploy --prod --dir=build'
echo 3. GitHub: Push to GitHub and connect to Netlify
echo.
echo 📁 Your build files are in the 'build' folder
echo 🎉 Your beautiful EV Dashboard is ready to go live!
echo.
pause
