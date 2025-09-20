@echo off
echo ========================================
echo  Dental Clinic Landing Page - Git Setup
echo ========================================
echo.

echo Checking if Git is installed...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Git is not installed. Please install Git first.
    echo.
    echo Download from: https://git-scm.com/download/win
    echo Or run: winget install --id Git.Git -e --source winget
    echo.
    pause
    exit /b 1
)

echo Git is installed!
echo.

echo Configuring Git...
git config --global user.name "Jazphet"
git config --global user.email "haivhh93@gmail.com"
echo Git configured successfully!
echo.

echo Initializing Git repository...
git init
echo.

echo Adding all files...
git add .
echo.

echo Creating initial commit...
git commit -m "Initial commit: Dental clinic landing page

- Modern React + Vite + Tailwind CSS setup
- Professional dental clinic design
- Responsive layout for all devices
- Complete appointment booking form
- shadcn/ui components integration
- TypeScript for type safety"
echo.

echo ========================================
echo  Next Steps:
echo ========================================
echo.
echo 1. Go to https://github.com/new
echo 2. Create repository named: landing-page
echo 3. Make it Public
echo 4. Don't initialize with README, .gitignore, or license
echo 5. Copy the repository URL
echo 6. Run these commands:
echo.
echo    git remote add origin https://github.com/Jazphet/landing-page.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo ========================================
echo  Repository will be available at:
echo  https://github.com/Jazphet/landing-page
echo ========================================
echo.

pause
