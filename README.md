# AI-Powered Sentiment Analyzer (Flask + Playwright)

A modern web application that analyzes text sentiment using HuggingFace AI models, built with Flask backend and tested with Playwright end-to-end tests.

## 📋 Description

This application provides a complete sentiment analysis solution with:

- **Secure Login System** - Simple authentication (username: `student`, password: `1234`)
- **Dashboard Interface** - Clean, modern UI for navigation
- **AI Sentiment Analyzer** - Real-time text analysis using HuggingFace's `twitter-roberta-base-sentiment` model
- **End-to-End Testing** - Comprehensive Playwright test suite covering all user flows
- **Full-Stack Application** - Fully functioning frontend (HTML/CSS/JavaScript) + backend (Flask/Python)

The application uses state-of-the-art NLP models to classify text sentiment as **Positive**, **Negative**, or **Neutral**, with a user-friendly interface and robust error handling.

## ✨ Features

- **Flask Backend** - Python web framework with RESTful API endpoints
- **HuggingFace AI Model** - `cardiffnlp/twitter-roberta-base-sentiment` for accurate sentiment analysis
- **Modern UI** - Responsive design with loading states, error handling, and smooth animations
- **Login + Dashboard Flow** - Complete authentication and navigation system
- **REST API Endpoint** - `/api/analyze` for programmatic access to sentiment analysis
- **Integrated Playwright E2E Tests** - Comprehensive test coverage for all user flows
- **Windows Support** - Fully compatible with Windows development environments
- **Local Development Friendly** - Easy setup and run configuration

## 📁 Project Structure

```
ai-playwright-project/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── templates/
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   └── analyzer.html
│   └── static/
│       ├── style.css
│       └── script.js
│
├── tests/
│   └── test_app.spec.ts
│
├── frontend/
│   └── index.html
│
└── README.md
```

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.8+** - [Download Python](https://www.python.org/downloads/)
- **Node.js 16+** - [Download Node.js](https://nodejs.org/)
- **pip** - Python package manager (comes with Python)
- **npm** - Node package manager (comes with Node.js)

## 🚀 Installation Instructions (Windows)

### Step 1: Clone or Navigate to Project Directory

```bash
cd ai-playwright-project
```

### Step 2: Set Up Python Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# For PowerShell:
.\venv\Scripts\Activate.ps1

# For Command Prompt:
venv\Scripts\activate.bat
```

### Step 3: Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

**Note:** The first installation may take several minutes as it downloads the HuggingFace AI model (~500MB). This is normal.

### Step 4: Install Node.js Dependencies (for Playwright)

```bash
# From project root directory
npm install
```

### Step 5: Install Playwright Browsers

```bash
npx playwright install
```

## ▶️ Running the Application

### Starting the Backend Server

1. **Activate the virtual environment** (if not already activated):

   ```bash
   # PowerShell
   .\venv\Scripts\Activate.ps1
   
   # Command Prompt
   venv\Scripts\activate.bat
   ```

2. **Navigate to backend directory**:

   ```bash
   cd backend
   ```

3. **Start the Flask server**:

   ```bash
   python app.py
   ```

   You should see output similar to:

   ```
   Loading model: cardiffnlp/twitter-roberta-base-sentiment...
   Model loaded successfully!
   * Running on http://127.0.0.1:5000
   ```

4. **Access the application**:
   - Open your browser and navigate to: `http://127.0.0.1:5000`
   - You'll be redirected to the login page

### Using the Application

1. **Login**:
   - Username: `student`
   - Password: `1234`

2. **Navigate to Dashboard**:
   - After successful login, you'll see the dashboard

3. **Open Sentiment Analyzer**:
   - Click "Open Sentiment Analyzer" button on the dashboard
   - Or directly navigate to: `http://127.0.0.1:5000/analyzer`

4. **Analyze Text**:
   - Enter text in the textarea
   - Click "Analyze Sentiment" button
   - View the sentiment result (Positive/Negative/Neutral)

## 🧪 Running Playwright Tests

### Prerequisites

- Make sure the Flask backend server is running on `http://127.0.0.1:5000`

### Run All Tests

```bash
# From project root directory
npx playwright test tests/test_app.spec.ts
```

### Run Tests in UI Mode (Interactive)

```bash
npx playwright test tests/test_app.spec.ts --ui
```

### Run Tests in Headed Mode (See Browser)

```bash
npx playwright test tests/test_app.spec.ts --headed
```

### Run a Specific Test

```bash
npx playwright test tests/test_app.spec.ts -g "LOGIN TEST"
```

## 📡 API Documentation

### POST /api/analyze

Analyze text sentiment using the AI model.

**Endpoint:** `http://127.0.0.1:5000/api/analyze`

**Method:** `POST`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "text": "I love programming and building applications!"
}
```

**Response (Success - 200):**
```json
{
  "label": "Positive"
}
```

**Response (Error - 400):**
```json
{
  "error": "No text provided for analysis"
}
```

**Example using cURL:**
```bash
curl -X POST http://127.0.0.1:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d "{\"text\": \"i love programming\"}"
```

**Example using JavaScript (fetch):**
```javascript
fetch('http://127.0.0.1:5000/api/analyze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: 'I love programming'
  })
})
.then(response => response.json())
.then(data => console.log(data.label)); // "Positive"
```

## 🧩 Available Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Redirects to login page |
| `/login` | GET, POST | Login page and authentication |
| `/dashboard` | GET | User dashboard after login |
| `/analyzer` | GET | Sentiment analyzer interface |
| `/api/analyze` | POST | API endpoint for sentiment analysis |

## 🔐 Login Credentials

- **Username:** `student`
- **Password:** `1234`

**Note:** This is a development credential. For production use, implement proper authentication with database storage and password hashing.

## 🧪 Test Coverage

The Playwright test suite includes:

1. **Login Test** - Validates login flow and redirect to dashboard
2. **Dashboard Test** - Verifies navigation to analyzer page
3. **Analyzer Test** - Tests text input, API call, and result display
4. **API Direct Test** - Validates API endpoint response format
5. **Integration Test** - Full end-to-end user flow
6. **Error Handling Test** - Invalid login credentials
7. **Input Validation Test** - Empty text handling

## 🛠️ Technology Stack

### Backend
- **Flask 3.0.0** - Web framework
- **Transformers 4.35.0** - HuggingFace model integration
- **PyTorch 2.1.0** - Deep learning framework
- **scipy** - Scientific computing
- **flask-cors** - CORS support

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern animations
- **Vanilla JavaScript** - Client-side logic

### Testing
- **Playwright** - End-to-end testing framework
- **TypeScript** - Test file syntax

## 📝 Development Notes

### Model Loading

The HuggingFace model is loaded once when the Flask server starts. The first run will download the model (~500MB), which may take a few minutes. Subsequent server starts will be faster as the model is cached locally.

### CPU-Only Mode

The application runs in CPU-only mode by default, making it compatible with all systems without GPU requirements. This is ideal for development and testing.

### CORS Configuration

CORS is enabled for all routes to allow frontend access. This is configured for development use. For production, restrict CORS to specific origins.

## 🐛 Troubleshooting

### Port Already in Use

If port 5000 is already in use:

```bash
# Change the port in backend/app.py
app.run(debug=True, host='127.0.0.1', port=5001)
```

### Model Download Issues

If the model fails to download:

- Check your internet connection
- Ensure sufficient disk space (~1GB)
- The model will be cached in your home directory under `.cache/huggingface/`

### Playwright Tests Failing

- Ensure Flask server is running on `http://127.0.0.1:5000`
- Check that all dependencies are installed
- Verify browser installation: `npx playwright install`

### Virtual Environment Issues

If activation fails:

```bash
# PowerShell execution policy (run as Administrator)
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## 📄 License

This project is for educational and development purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📧 Support

For issues or questions, please open an issue in the project repository.

---

**Happy Coding! 🚀**

