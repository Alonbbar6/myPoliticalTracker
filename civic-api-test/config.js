/**
 * Google Civic Information API Configuration
 * 
 * INSTRUCTIONS:
 * 1. Replace 'YOUR_API_KEY_HERE' with your actual Google Civic Information API key
 * 2. Get your API key from: https://console.cloud.google.com/apis/credentials
 * 3. Make sure the Google Civic Information API is enabled in your Google Cloud project
 * 4. Ensure your API key has HTTP referrer restrictions set to allow localhost
 * 
 * IMPORTANT: Never commit this file with your real API key to a public repository!
 */

const CONFIG = {
    // Replace this with your actual API key
    API_KEY: 'AIzaSyD9rzLJCUqRSCi9mKpo0fxZ1ACxffe5mzc',
    
    // API endpoint (using www subdomain as per official docs)
    API_URL: 'https://www.googleapis.com/civicinfo/v2/representatives',
    
    // Default test address
    DEFAULT_ADDRESS: '1600 Pennsylvania Ave NW, Washington, DC 20500'
};

// Validate API key on load
window.addEventListener('DOMContentLoaded', () => {
    const keyStatusEl = document.getElementById('keyStatus');
    
    if (CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
        keyStatusEl.innerHTML = '❌ <strong>API Key Not Configured</strong><br>Please edit config.js and add your API key';
        keyStatusEl.style.color = '#d32f2f';
    } else {
        keyStatusEl.innerHTML = '✅ <strong>API Key Configured</strong><br>Ready to test';
        keyStatusEl.style.color = '#388e3c';
    }
});
