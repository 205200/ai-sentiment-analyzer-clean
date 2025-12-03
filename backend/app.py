"""
Flask backend for AI-powered web app.
Main application file with routes for login, dashboard, and AI analysis.
"""

# Third-party imports
import numpy as np
from flask import Flask, render_template, request, jsonify, redirect
from flask_cors import CORS
from scipy.special import softmax
from transformers import AutoTokenizer, AutoModelForSequenceClassification

MODEL_NAME = "cardiffnlp/twitter-roberta-base-sentiment"

# Load tokenizer and model (CPU only, no GPU required)
print(f"Loading model: {MODEL_NAME}...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME)
# Ensure model is on CPU (Windows compatible, no GPU required)
model.eval()
print("Model loaded successfully!")

# Label mapping for the model output
LABELS = ["Negative", "Neutral", "Positive"]


def analyze_text(text):
    """
    Analyzes text sentiment using the HuggingFace model.
    
    Args:
        text (str): Text to analyze
        
    Returns:
        str: Sentiment label - "Negative", "Neutral", or "Positive"
    """
    # Tokenize the text
    encoded_input = tokenizer(text, return_tensors='pt', truncation=True, max_length=512)
    
    # Run inference (automatically uses CPU if no GPU available)
    outputs = model(**encoded_input)
    
    # Get scores and apply softmax
    scores = outputs.logits[0].detach().numpy()
    scores = softmax(scores)
    
    # Get the label with highest score
    label_id = np.argmax(scores)
    label = LABELS[label_id]
    
    return label


app = Flask(__name__)
# Enable CORS for all routes to allow frontend access
CORS(app)


@app.route('/')
def index():
    """Redirect to login page."""
    return render_template('login.html')


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username")
        password = request.form.get("password")
        if username == "student" and password == "1234":
            return redirect("/dashboard")
        return render_template("login.html", error="Invalid login")
    return render_template("login.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/analyzer")
def analyzer_page():
    return render_template("analyzer.html")


@app.route('/api/analyze', methods=['POST'])
def api_analyze():
    """
    API endpoint for sentiment analysis using HuggingFace model.
    
    Expected JSON: {'text': 'your text to analyze'}
    Returns JSON: {'label': 'Negative'|'Neutral'|'Positive'}
    """
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        text = data.get('text', '').strip()
        
        if not text:
            return jsonify({'error': 'No text provided for analysis'}), 400
        
        # Perform real sentiment analysis
        label = analyze_text(text)
        
        return jsonify({'label': label}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    # Run Flask app on localhost, port 5000
    # For production: set debug=False and configure proper host/port
    app.run(debug=True, host='127.0.0.1', port=5000)

