# Frontend Deployment Guide

## GitHub Pages Deployment

This frontend is a static HTML/CSS/JavaScript application ready for GitHub Pages deployment.

### Configuration

**API URL Configuration:**
- The backend API URL is configured in `script.js` at the top of the file
- Current setting: `const API_URL = "https://Mego205200.pythonanywhere.com/api/analyze";`
- **To change the backend URL:** Edit this constant in `script.js`

**For Local Testing:**
- Temporarily change API_URL to: `"http://127.0.0.1:5000/api/analyze"`
- Make sure your local backend server is running

### Deploy to GitHub Pages

1. **Commit your changes to the main branch:**
   ```bash
   git add frontend/
   git commit -m "Add frontend files for GitHub Pages"
   git push origin main
   ```

2. **Configure GitHub Pages:**
   - Go to your GitHub repository
   - Navigate to: **Settings** → **Pages**
   - Under **Source**, select:
     - **Branch:** `main` (or your default branch)
     - **Folder:** `/frontend` (if frontend files are in a subdirectory)
     - **OR** `/ (root)` if frontend files are in the repository root
   - Click **Save**

3. **Wait for deployment:**
   - GitHub Pages usually takes about 1 minute to deploy
   - Your site will be available at: `https://<USERNAME>.github.io/<repository-name>/`
   - If using `/frontend` folder: `https://<USERNAME>.github.io/<repository-name>/frontend/`

### File Structure

```
frontend/
├── index.html          # Main HTML file
├── style.css          # Stylesheet
├── script.js          # JavaScript with API_URL configuration
└── README_DEPLOY.md   # This file
```

### Troubleshooting

**CORS Errors:**
- Make sure your backend (PythonAnywhere) has CORS enabled
- Backend should allow requests from your GitHub Pages domain
- Check backend/app.py CORS configuration

**404 Errors:**
- Verify the folder path in GitHub Pages settings matches your file structure
- Check that files are committed and pushed to the repository

**API Not Working:**
- Verify API_URL in script.js matches your backend URL
- Check browser console (F12) for error messages
- Ensure backend is running and accessible

### Local Testing

To test locally before deploying:

1. Open `index.html` directly in a browser
2. Or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (if you have http-server installed)
   npx http-server
   ```
3. Access at: `http://localhost:8000`

**Note:** For local testing with a local backend, temporarily change API_URL in `script.js` to:
```javascript
const API_URL = "http://127.0.0.1:5000/api/analyze";
```

### Production Checklist

- [ ] API_URL is set to production backend URL
- [ ] All files are committed to repository
- [ ] GitHub Pages is configured correctly
- [ ] Backend CORS allows GitHub Pages domain
- [ ] Test the deployed site works correctly

