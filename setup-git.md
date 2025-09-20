# Git Setup Instructions

Follow these steps to set up Git and push your project to GitHub:

## Step 1: Install Git

### Option A: Download from Official Website
1. Go to https://git-scm.com/download/win
2. Download the latest version for Windows
3. Run the installer with default settings
4. Restart your PowerShell/terminal

### Option B: Install via Package Manager
```powershell
# Try winget (if available)
winget install --id Git.Git -e --source winget

# Or try chocolatey (if available)
choco install git
```

## Step 2: Verify Git Installation
```bash
git --version
```

## Step 3: Configure Git
```bash
git config --global user.name "Jazphet"
git config --global user.email "haivhh93@gmail.com"
```

## Step 4: Initialize Repository and Push

Run these commands in your project directory:

```bash
# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Dental clinic landing page

- Modern React + Vite + Tailwind CSS setup
- Professional dental clinic design
- Responsive layout for all devices
- Complete appointment booking form
- shadcn/ui components integration
- TypeScript for type safety"

# Create GitHub repository (do this manually on GitHub.com)
# Go to https://github.com/new
# Repository name: landing-page
# Description: Dental clinic landing page built with React + Vite + Tailwind CSS
# Make it Public
# Don't initialize with README, .gitignore, or license

# Add remote origin (replace with your actual repository URL)
git remote add origin https://github.com/Jazphet/landing-page.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 5: Create GitHub Repository

1. Go to https://github.com
2. Sign in to your account
3. Click the "+" icon → "New repository"
4. Repository name: `landing-page`
5. Description: `Dental clinic landing page built with React + Vite + Tailwind CSS`
6. Make it **Public**
7. **Don't** initialize with README, .gitignore, or license (we already have these files)
8. Click "Create repository"

## Step 6: Alternative - Use GitHub CLI (if available)

If you have GitHub CLI installed:

```bash
# Install GitHub CLI (if not installed)
winget install --id GitHub.cli

# Login to GitHub
gh auth login

# Create repository and push
gh repo create landing-page --public --source=. --remote=origin --push
```

## Troubleshooting

### If you get authentication errors:
1. Use Personal Access Token instead of password
2. Go to GitHub Settings → Developer settings → Personal access tokens
3. Generate new token with repo permissions
4. Use token as password when prompted

### If you get permission errors:
1. Make sure you're logged into the correct GitHub account
2. Check repository name matches exactly
3. Verify you have write permissions to the repository

## Project Files Included

Your project now includes:
- ✅ Complete React + Vite + Tailwind CSS setup
- ✅ Professional dental clinic landing page
- ✅ README.md with project documentation
- ✅ .gitignore for proper file exclusions
- ✅ All source code and dependencies

Once you complete these steps, your project will be available at:
https://github.com/Jazphet/landing-page
