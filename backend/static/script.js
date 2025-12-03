/**
 * AI Sentiment Analyzer - Frontend Script
 * Handles text input, API communication, and result display
 */

/**
 * Analyzes text sentiment by sending POST request to backend API
 */
async function analyzeText() {
    // Get DOM elements
    const textInput = document.getElementById('textInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const loading = document.getElementById('loading');
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');
    const errorBox = document.getElementById('errorBox');
    
    // Read text from textarea
    const text = textInput.value.trim();
    
    // Validate input
    if (!text) {
        showError('Please enter some text to analyze.');
        return;
    }
    
    // Hide previous results and errors
    hideElement(resultBox);
    hideElement(errorBox);
    
    // Show loading animation
    showElement(loading);
    
    // Disable button during analysis
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = 'Analyzing...';
    
    try {
        // Send POST request to API endpoint
        const response = await fetch('http://127.0.0.1:5000/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text
            }),
            mode: 'cors',
            credentials: 'omit'
        });
        
        // Check if response is OK
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'Unknown error occurred' }));
            throw new Error(errorData.error || `Server error: ${response.status}`);
        }
        
        // Parse JSON response
        const data = await response.json();
        
        // Validate response structure
        if (!data || !data.label) {
            throw new Error('Invalid response from server: missing label data');
        }
        
        // Hide loading, show result
        hideElement(loading);
        displayResult(data.label);
        
    } catch (error) {
        // Hide loading on error
        hideElement(loading);
        
        // Handle different error types
        let errorMessage = 'An error occurred during analysis. ';
        
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            errorMessage = 'Could not connect to the server. Make sure the backend is running at http://127.0.0.1:5000';
        } else if (error.message.includes('CORS')) {
            errorMessage = 'CORS error detected. Check backend CORS configuration.';
        } else {
            errorMessage = error.message;
        }
        
        showError(errorMessage);
        
    } finally {
        // Re-enable button
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = 'Analyze Sentiment';
    }
}

/**
 * Displays the sentiment result in the result box
 * @param {string} label - The sentiment label (Negative, Neutral, or Positive)
 */
function displayResult(label) {
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');
    
    if (!resultBox || !resultText) {
        console.error('Result elements not found');
        return;
    }
    
    // Map label to lowercase for CSS class
    const labelLower = label.toLowerCase();
    
    // Clear previous classes
    resultText.className = '';
    
    // Add appropriate class based on sentiment
    resultText.classList.add(`result-${labelLower}`);
    
    // Set the text content
    resultText.textContent = `Sentiment: ${label}`;
    
    // Show the result box
    showElement(resultBox);
}

/**
 * Shows an error message in the error box
 * @param {string} message - Error message to display
 */
function showError(message) {
    const errorBox = document.getElementById('errorBox');
    const resultBox = document.getElementById('resultBox');
    
    // Hide result box if showing
    hideElement(resultBox);
    
    if (errorBox) {
        errorBox.textContent = message;
        showElement(errorBox);
    } else {
        // Fallback to alert if error box doesn't exist
        alert(message);
    }
}

/**
 * Shows an element by removing the 'hidden' class
 * @param {HTMLElement} element - Element to show
 */
function showElement(element) {
    if (element) {
        element.classList.remove('hidden');
    }
}

/**
 * Hides an element by adding the 'hidden' class
 * @param {HTMLElement} element - Element to hide
 */
function hideElement(element) {
    if (element) {
        element.classList.add('hidden');
    }
}

// Add event listener when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeText);
    } else {
        console.error('Analyze button not found');
    }
});
