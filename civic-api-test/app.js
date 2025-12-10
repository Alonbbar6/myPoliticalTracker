/**
 * Google Civic Information API Test Application
 * 
 * This script handles:
 * - Fetching representative data from the Google Civic Information API
 * - Displaying results in a user-friendly format
 * - Error handling and user feedback
 */

// Main function to search for representatives
async function searchRepresentatives() {
    const addressInput = document.getElementById('addressInput');
    const address = addressInput.value.trim();
    
    // Validate input
    if (!address) {
        showError('Please enter an address');
        return;
    }
    
    // Validate API key
    if (CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
        showError('API key not configured. Please edit config.js and add your API key.');
        return;
    }
    
    // Clear previous results and errors
    clearResults();
    showLoading(true);
    
    try {
        // Build API URL with parameters
        const url = new URL(CONFIG.API_URL);
        url.searchParams.append('address', address);
        url.searchParams.append('key', CONFIG.API_KEY);
        
        console.log('Fetching from:', url.toString().replace(CONFIG.API_KEY, 'API_KEY_HIDDEN'));
        
        // Make API request
        const response = await fetch(url.toString());
        const data = await response.json();
        
        // Check for errors
        if (!response.ok) {
            throw new Error(data.error?.message || `API returned status ${response.status}`);
        }
        
        // Display results
        displayResults(data, address);
        
    } catch (error) {
        console.error('API Error:', error);
        showError(`Error: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

// Display the API results
function displayResults(data, address) {
    const resultsDiv = document.getElementById('results');
    
    if (!data.offices || !data.officials) {
        showError('No representatives found for this address');
        return;
    }
    
    let html = `
        <div class="results-header">
            <h2>Representatives for:</h2>
            <p class="address">${address}</p>
            <p class="count">Found ${data.officials.length} officials</p>
        </div>
    `;
    
    // Map offices to officials
    data.offices.forEach(office => {
        const officialIndices = office.officialIndices || [];
        
        officialIndices.forEach(index => {
            const official = data.officials[index];
            if (official) {
                html += createOfficialCard(official, office);
            }
        });
    });
    
    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
}

// Create HTML card for each official
function createOfficialCard(official, office) {
    const photoUrl = official.photoUrl || 'https://via.placeholder.com/150?text=No+Photo';
    const party = official.party || 'Unknown';
    const partyClass = party.toLowerCase().includes('democrat') ? 'democrat' : 
                       party.toLowerCase().includes('republican') ? 'republican' : 'other';
    
    let contactInfo = '<div class="contact-info">';
    
    // Phone
    if (official.phones && official.phones.length > 0) {
        contactInfo += `<div class="contact-item">📞 ${official.phones[0]}</div>`;
    }
    
    // Email
    if (official.emails && official.emails.length > 0) {
        contactInfo += `<div class="contact-item">✉️ <a href="mailto:${official.emails[0]}">${official.emails[0]}</a></div>`;
    }
    
    // Address
    if (official.address && official.address.length > 0) {
        const addr = official.address[0];
        const fullAddress = `${addr.line1 || ''}, ${addr.city || ''}, ${addr.state || ''} ${addr.zip || ''}`;
        contactInfo += `<div class="contact-item">📍 ${fullAddress}</div>`;
    }
    
    // Social Media
    if (official.channels && official.channels.length > 0) {
        contactInfo += '<div class="social-media">';
        official.channels.forEach(channel => {
            const icon = getSocialIcon(channel.type);
            contactInfo += `<a href="${getSocialUrl(channel.type, channel.id)}" target="_blank" class="social-link">${icon} ${channel.type}</a>`;
        });
        contactInfo += '</div>';
    }
    
    // URLs
    if (official.urls && official.urls.length > 0) {
        contactInfo += `<div class="contact-item">🌐 <a href="${official.urls[0]}" target="_blank">Official Website</a></div>`;
    }
    
    contactInfo += '</div>';
    
    return `
        <div class="official-card">
            <div class="official-photo">
                <img src="${photoUrl}" alt="${official.name}" onerror="this.src='https://via.placeholder.com/150?text=No+Photo'">
            </div>
            <div class="official-info">
                <h3>${official.name}</h3>
                <p class="office">${office.name}</p>
                <span class="party ${partyClass}">${party}</span>
                ${contactInfo}
            </div>
        </div>
    `;
}

// Get social media icon
function getSocialIcon(type) {
    const icons = {
        'Facebook': '📘',
        'Twitter': '🐦',
        'YouTube': '📺',
        'Instagram': '📷',
        'LinkedIn': '💼'
    };
    return icons[type] || '🔗';
}

// Get social media URL
function getSocialUrl(type, id) {
    const urls = {
        'Facebook': `https://facebook.com/${id}`,
        'Twitter': `https://twitter.com/${id}`,
        'YouTube': `https://youtube.com/${id}`,
        'Instagram': `https://instagram.com/${id}`,
        'LinkedIn': `https://linkedin.com/in/${id}`
    };
    return urls[type] || '#';
}

// Show loading indicator
function showLoading(show) {
    const loadingDiv = document.getElementById('loading');
    loadingDiv.style.display = show ? 'block' : 'none';
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Clear results and errors
function clearResults() {
    document.getElementById('results').style.display = 'none';
    document.getElementById('error').style.display = 'none';
}

// Allow Enter key to trigger search
document.addEventListener('DOMContentLoaded', () => {
    const addressInput = document.getElementById('addressInput');
    addressInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchRepresentatives();
        }
    });
});
