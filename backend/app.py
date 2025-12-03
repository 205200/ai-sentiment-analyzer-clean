"""
Flask backend for AI-powered web app - Lightweight version for PythonAnywhere.
Uses HuggingFace Inference API instead of local models.
"""

from flask import Flask, render_template, request, jsonify, redirect
from flask_cors import CORS
import requests

app = Flask(__name__)
# Enable CORS for all routes to allow frontend access
CORS(app)

# HuggingFace Inference API configuration
HF_API_URL = "https://api-inference.huggingface.co/models/cardiffnlp/twitter-roberta-base-sentiment"
HF_HEADERS = {"Authorization": "Bearer YOUR_API_KEY"}


@app.route('/')
def index():
    """Home route - simple API status."""
    return "API is Live!"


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
    API endpoint for sentiment analysis using HuggingFace Inference API.
    
    Expected JSON: {'text': 'your text to analyze'}
    Returns JSON: {'label': 'Negative'|'Neutral'|'Positive'}
    """
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        text = data.get('text', '').strip()
        
        if not text:
            return jsonify({'error': 'Text is required'}), 400
        
        # Prepare payload for HuggingFace Inference API
        payload = {"inputs": text}
        
        # Send request to HuggingFace Inference API
        response = requests.post(HF_API_URL, headers=HF_HEADERS, json=payload, timeout=30)
        
        # Check if request was successful
        if response.status_code != 200:
            error_msg = f"HuggingFace API error: {response.status_code}"
            try:
                error_data = response.json()
                error_msg = error_data.get('error', error_msg)
            except:
                pass
            return jsonify({'error': error_msg}), response.status_code
        
        result = response.json()
        
        # Handle different response formats from HuggingFace API
        if isinstance(result, list) and len(result) > 0:
            if isinstance(result[0], list) and len(result[0]) > 0:
                # Extract label from nested structure
                label_item = result[0][0]
                if isinstance(label_item, dict) and 'label' in label_item:
                    label = label_item['label']
                else:
                    return jsonify({'error': 'Unexpected API response format'}), 500
            else:
                return jsonify({'error': 'Unexpected API response format'}), 500
        elif isinstance(result, dict) and 'label' in result:
            label = result['label']
        else:
            return jsonify({'error': 'Unexpected API response format'}), 500
        
        # Map HuggingFace label to our format
        label_lower = label.lower()
        if "positive" in label_lower:
            sentiment = "Positive"
        elif "negative" in label_lower:
            sentiment = "Negative"
        else:
            sentiment = "Neutral"
        
        return jsonify({'label': sentiment}), 200
        
    except requests.exceptions.Timeout:
        return jsonify({'error': 'Request timeout - HuggingFace API took too long to respond'}), 504
    except requests.exceptions.RequestException as e:
        return jsonify({'error': f'Network error: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    # Run Flask app on localhost, port 5000
    # For production: set debug=False and configure proper host/port
    app.run(debug=True, host='127.0.0.1', port=5000)
