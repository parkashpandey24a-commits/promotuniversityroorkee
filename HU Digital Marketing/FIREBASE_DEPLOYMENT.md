# Firebase Deployment Guide

## Prerequisites
1. **Node.js** - Install from https://nodejs.org/ (v18 or higher recommended)
2. **Firebase Account** - Create one at https://firebase.google.com/
3. **npm** - Comes with Node.js

## Step-by-Step Deployment

### Step 1: Install Node.js
If you haven't already:
- Download from https://nodejs.org/
- Install using the installer
- Verify installation by running `node --version` and `npm --version` in terminal

### Step 2: Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Step 3: Login to Firebase
```bash
firebase login
```
This will open a browser window to authenticate with your Google account.

### Step 4: Initialize Firebase in Your Project (If First Time)
```bash
firebase init
```
Select:
- Choose "Hosting" and "Functions"
- Select your Firebase project from the list
- Default public directory: `public`
- Configure as single-page app: `Y` (yes)
- Keep other defaults

### Step 5: Install Dependencies
```bash
cd functions
npm install
cd ..
```

### Step 6: Deploy to Firebase
```bash
firebase deploy
```

This will deploy:
- **Hosting**: Your static files (HTML, CSS, JS) to Firebase Hosting
- **Functions**: Your API endpoints to Cloud Functions

## After Deployment

You'll get URLs like:
- **Hosting URL**: `https://your-project.web.app`
- **Functions URL**: `https://us-central1-your-project.cloudfunctions.net/app`

### Update Your JS Files
After deployment, update your API calls in `public/assets/js/main.js`:

**For API calls to work:**
```javascript
// Change from localhost to your Firebase Functions URL
const API_URL = "https://us-central1-YOUR_PROJECT_ID.cloudfunctions.net/app";

// Then use:
fetch(API_URL + "/api/contact", { ... })
fetch(API_URL + "/api/newsletter", { ... })
```

## Configuration Notes

- **firebase.json**: Handles routing from hosting to Cloud Functions
- **functions/index.js**: Contains your Express app and API routes
- **public/**: Your static website files

## Troubleshooting

**Firebase not recognized?**
- Run `npm install -g firebase-tools` again
- Restart your terminal

**Functions deployment fails?**
- Make sure you're logged in: `firebase login`
- Check Node.js version: `node --version` (should be 18+)
- Try `firebase deploy --verbose` for detailed errors

**API calls not working after deployment?**
- Update the API URL in your JavaScript files
- Check Cloud Functions logs in Firebase Console

## Firebase Console
Manage your project at: https://console.firebase.google.com/

---

Questions? Check Firebase docs: https://firebase.google.com/docs
