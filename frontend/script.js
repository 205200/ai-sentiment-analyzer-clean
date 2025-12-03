/**
 * AI Sentiment Analyzer - Frontend Script
 * Handles text input, API communication, and result display
 * Ready for GitHub Pages deployment
 */

// API URL - Update this if your backend domain changes
const API_URL = "https://Mego205200.pythonanywhere.com/api/analyze";

/**
 * Analyzes text sentiment by sending POST request to backend API
 */
async function analyzeText() {
    console.log('Analyzing text...');
    
    // Get DOM elements
    const textInput = document.getElementById('textInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const loading = document.getElementById('loading');
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');
    const errorBox = document.getElementById('errorBox');
    
    // Validate elements exist
    if (!textInput || !analyzeBtn) {
        console.error('Required elements not found');
        showError('Page elements not properly loaded. Please refresh the page.');
        return;
    }
    
    // Read text from textarea and trim whitespace
    const text = textInput.value.trim();
    
    // Validate non-empty input
    if (!text) {
        showError('Please enter some text to analyze.');
        return;
    }
    
    console.log('Text to analyze:', text.substring(0, 50) + (text.length > 50 ? '...' : ''));
    
    // Hide previous results and errors
    hideElement(resultBox);
    hideElement(errorBox);
    
    // Show loading indicator
    showElement(loading);
    
    // Disable button during analysis
    analyzeBtn.disabled = true;
    const originalButtonText = analyzeBtn.textContent;
    analyzeBtn.textContent = 'Analyzing...';
    
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
    
    try {
        console.log('Sending request to:', API_URL);
        
        // Send POST request to API endpoint
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text
            }),
            signal: controller.signal,
            mode: 'cors',
            credentials: 'omit'
        });
        
        // Clear timeout since request completed
        clearTimeout(timeoutId);
        
        console.log('Response received:', response.status, response.statusText);
        
        // Check if response is OK
        if (!response.ok) {
            let errorMsg = `Server error: ${response.status}`;
            try {
                const errorData = await response.json();
                errorMsg = errorData.error || errorMsg;
                console.error('Server error response:', errorData);
            } catch (e) {
                console.error('Could not parse error response');
            }
            throw new Error(errorMsg);
        }
        
        // Parse JSON response
        let data;
        try {
            data = await response.json();
            console.log('Response data:', data);
        } catch (e) {
            throw new Error('Invalid JSON response from server');
        }
        
        // Validate response structure
        if (!data || typeof data !== 'object') {
            throw new Error('Unexpected response format from server');
        }
        
        if (!data.label) {
            throw new Error('Response missing label field');
        }
        
        // Hide loading, show result
        hideElement(loading);
        displayResult(data.label);
        console.log('Analysis complete. Sentiment:', data.label);
        
    } catch (error) {
        // Clear timeout in case of error
        clearTimeout(timeoutId);
        
        // Hide loading on error
        hideElement(loading);
        
        console.error('Error during analysis:', error);
        
        // Handle different error types with clear messages
        let errorMessage;
        
        if (error.name === 'AbortError' || error.message.includes('timeout')) {
            errorMessage = 'Request timeout - The analysis took too long. Please try again.';
        } else if (error.message.includes('Failed to fetch') || 
                   error.message.includes('NetworkError') ||
                   error.message.includes('Network request failed')) {
            errorMessage = 'Backend unreachable — check API URL or CORS. Unable to connect to the server.';
        } else if (error.message.includes('CORS') || 
                   error.message.includes('Cross-Origin')) {
            errorMessage = 'CORS error — Backend may not allow requests from this domain. Check backend CORS configuration.';
        } else if (error.message.includes('JSON')) {
            errorMessage = 'Invalid response format from server. Please check backend configuration.';
        } else {
            errorMessage = error.message || 'An unexpected error occurred during analysis.';
        }
        
        showError(errorMessage);
        
    } finally {
        // Re-enable button
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = originalButtonText;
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
        console.error('Error box not found, using alert');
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
    console.log('Frontend script loaded');
    console.log('API URL:', API_URL);
    
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            analyzeText();
        });
        console.log('Event listener attached to analyze button');
    } else {
        console.error('Analyze button not found');
    }
    
    // Also handle form submission if form exists
    const form = document.getElementById('analyzeForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            analyzeText();
        });
    }
});

