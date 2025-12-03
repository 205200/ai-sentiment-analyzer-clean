# AI-Powered Web App

A Flask-based web application with AI text analysis capabilities.

## Project Structure

```
ai-playwright-project/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── requirements.txt    # Python dependencies
│   ├── templates/          # HTML templates
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   └── analyzer.html
│   └── static/             # Static assets
│       ├── style.css
│       └── script.js
├── frontend/
│   └── index.html          # Single-file demo
├── tests/                  # Test files (TODO)
└── docs/                   # Documentation
    └── README_DRAFT.md
```

## Setup Instructions

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Windows 10/11 (or compatible OS)

### Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - Windows PowerShell:
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - Windows Command Prompt:
     ```cmd
     venv\Scripts\activate.bat
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. **Start the Flask backend:**
   ```bash
   cd backend
   python app.py
   ```

   The server will start at `http://127.0.0.1:5000`

2. **Open the frontend:**
   - Option 1: Open `frontend/index.html` directly in a web browser
   - Option 2: Navigate to `http://127.0.0.1:5000` for the full app (login → dashboard → analyzer)

## Features

- **Login System**: Basic login interface (authentication logic TODO)
- **Dashboard**: Main user interface with navigation
- **AI Analyzer**: Text analysis endpoint (AI model integration TODO)

## Customization

### Backend (`backend/app.py`)

- Add authentication logic in the `/login` route
- Initialize AI models in the `/analyze` route
- Add database connections if needed
- Configure CORS settings for production

### Frontend (`backend/static/`)

- Customize styles in `style.css`
- Add more interactive features in `script.js`
- Modify HTML templates in `templates/` directory

### Single File Demo (`frontend/index.html`)

- Standalone HTML file for quick testing
- Can be opened directly in browser or served via web server

## API Endpoints

- `GET /` - Redirects to login
- `GET /login` - Shows login form
- `POST /login` - Processes login (TODO: add authentication)
- `GET /dashboard` - User dashboard
- `POST /analyze` - AI text analysis endpoint

### Example API Call

```javascript
fetch('http://127.0.0.1:5000/analyze', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        text: 'Your text to analyze here'
    })
})
.then(response => response.json())
.then(data => console.log(data));
```

## Dependencies

- **Flask**: Web framework
- **flask-cors**: CORS support for cross-origin requests
- **transformers**: Hugging Face transformers library for AI models
- **torch**: PyTorch for deep learning
- **sentencepiece**: Text tokenization
- **scipy**: Scientific computing library

## TODO / Next Steps

- [ ] Implement actual authentication system
- [ ] Add database for user management
- [ ] Integrate AI models (transformers, etc.)
- [ ] Add error handling and logging
- [ ] Write unit and integration tests
- [ ] Add configuration file for settings
- [ ] Deploy to production environment
- [ ] Add user registration
- [ ] Implement session management
- [ ] Add data persistence

## Development Notes

- This is a starter skeleton with minimal working functionality
- All files include TODO comments for customization points
- Windows-compatible paths and configurations
- CORS is enabled for development (configure for production)

## Deployment-Ready Folder Structure

### Backend Structure

The backend is organized as a standard Flask application:

```
backend/
├── app.py              # Main Flask application (production-ready)
├── requirements.txt    # Python dependencies including gunicorn
├── templates/          # HTML templates served by Flask
│   ├── login.html     # Login page template
│   ├── dashboard.html # Dashboard page template
│   └── analyzer.html  # Analyzer page template
└── static/             # Static assets (CSS, JS)
    ├── style.css      # Global stylesheet
    └── script.js      # Frontend JavaScript for analyzer
```

**Key Points:**
- `app.py` contains the Flask app object named `app` (required for gunicorn)
- Templates use Flask's `url_for()` to generate static file URLs
- Static files are automatically served by Flask
- All routes are defined in `app.py`
- CORS is configured to allow frontend access

### Frontend Connection to Backend

The frontend connects to the backend in two ways:

1. **Templated Pages (Login, Dashboard, Analyzer):**
   - Served directly by Flask from `backend/templates/`
   - Accessible at: `http://127.0.0.1:5000/` (login)
   - Static files (CSS/JS) linked via `{{ url_for('static', filename='...') }}`
   - Works seamlessly with Flask routing

2. **API Calls:**
   - Frontend JavaScript makes POST requests to `/api/analyze`
   - API endpoint: `http://127.0.0.1:5000/api/analyze`
   - Returns JSON: `{"label": "Positive"|"Negative"|"Neutral"}`
   - CORS enabled for cross-origin requests

**Where to Change API URL for Production:**

1. **In Flask Templates (backend/templates/analyzer.html):**
   - Currently uses: `http://127.0.0.1:5000/api/analyze`
   - Located in: `backend/static/script.js` (line 40)
   - Change to: `https://your-backend-url.onrender.com/api/analyze`

2. **In Standalone Frontend (frontend/index.html):**
   - Update fetch URL to your production backend URL
   - Replace all instances of `http://127.0.0.1:5000` with your backend URL

3. **Dynamic URL (Recommended):**
   ```javascript
   // Use environment variable or relative URL
   const API_URL = window.location.hostname === 'localhost' 
     ? 'http://127.0.0.1:5000/api/analyze'
     : 'https://your-backend-url.onrender.com/api/analyze';
   ```

### Test Execution

Tests are located in `tests/test_app.spec.ts`:

**Running Tests:**
```bash
# Install Playwright (one-time setup)
npm install
npx playwright install

# Run all tests
npx playwright test tests/test_app.spec.ts

# Run in UI mode
npx playwright test tests/test_app.spec.ts --ui

# Run specific test
npx playwright test tests/test_app.spec.ts -g "LOGIN TEST"
```

**Prerequisites:**
- Flask server must be running on `http://127.0.0.1:5000`
- Node.js and npm installed
- Playwright browsers installed

**Test Coverage:**
- Login flow
- Dashboard navigation
- Analyzer functionality
- API direct testing
- Error handling
- Full integration tests

### Deploying Frontend to GitHub Pages (Free)

1. **Prepare Frontend Files:**
   - Create a new repository or branch for frontend
   - Copy `backend/templates/*.html` files
   - Copy `backend/static/*` files (CSS, JS)
   - Create proper directory structure

2. **Update API URLs:**
   - Change all API URLs to production backend URL
   - Update CORS settings on backend to allow GitHub Pages domain

3. **Deploy to GitHub Pages:**
   ```bash
   # Create gh-pages branch
   git checkout -b gh-pages
   
   # Move files to root
   # (GitHub Pages serves from root)
   
   # Commit and push
   git add .
   git commit -m "Deploy frontend to GitHub Pages"
   git push origin gh-pages
   ```

4. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Select source branch: `gh-pages`
   - Select folder: `/ (root)`
   - Save - your site will be at: `https://username.github.io/repo-name/`

5. **Update Backend CORS:**
   ```python
   # In backend/app.py
   CORS(app, origins=[
       "https://your-username.github.io",
       "http://localhost:5000"  # Keep for local dev
   ])
   ```

**Alternative: Deploy Static Files Only**
- Use `frontend/index.html` as standalone
- Update API URL in the file
- Deploy to GitHub Pages, Netlify, or Vercel

### Production Deployment Checklist

**Backend (Render/Heroku/etc.):**
- [ ] Set root directory to `backend`
- [ ] Build command: `pip install -r requirements.txt`
- [ ] Start command: `gunicorn app:app`
- [ ] Environment variables configured
- [ ] CORS updated for production domain
- [ ] Debug mode disabled (set in code)

**Frontend:**
- [ ] API URLs updated to production backend
- [ ] CORS allows frontend domain
- [ ] Static assets properly linked
- [ ] Tested with production backend

**Configuration Files:**
- [ ] `requirements.txt` includes gunicorn
- [ ] `app.py` uses `app` as Flask instance name
- [ ] All dependencies listed
- [ ] No hardcoded localhost URLs

## License

TODO: Add license information

