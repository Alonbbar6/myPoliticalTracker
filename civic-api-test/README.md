# Google Civic Information API Test Application

A simple web application to test your Google Civic Information API key and view representative data.

## 🚀 Quick Start

### Step 1: Configure Your API Key

1. Open `config.js`
2. Replace `'YOUR_API_KEY_HERE'` with your actual Google Civic Information API key
3. Save the file

```javascript
const CONFIG = {
    API_KEY: 'YOUR_ACTUAL_API_KEY_HERE',
    // ...
};
```

### Step 2: Start a Local Web Server

You **MUST** run this from a local web server (not by opening the HTML file directly) because:
- The API key has HTTP referrer restrictions
- Browsers need proper referrer headers

#### Option A: Using Python (Recommended)

**Python 3:**
```bash
cd /Users/alonsobardales/Desktop/Political\ app/civic-api-test
python3 -m http.server 8082
```

**Python 2:**
```bash
cd /Users/alonsobardales/Desktop/Political\ app/civic-api-test
python -m SimpleHTTPServer 8082
```

#### Option B: Using Node.js

Install `http-server` globally:
```bash
npm install -g http-server
```

Then run:
```bash
cd /Users/alonsobardales/Desktop/Political\ app/civic-api-test
http-server -p 8082
```

#### Option C: Using PHP

```bash
cd /Users/alonsobardales/Desktop/Political\ app/civic-api-test
php -S localhost:8082
```

### Step 3: Open in Browser

Navigate to: **http://localhost:8082**

## 📋 Prerequisites

### 1. Enable the Google Civic Information API

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/library)
2. Search for "Google Civic Information API"
3. Click **Enable**

### 2. Configure API Key Restrictions

1. Go to [API Credentials](https://console.cloud.google.com/apis/credentials)
2. Click on your API key
3. Under **Application restrictions**:
   - Select **HTTP referrers (web sites)**
   - Add these referrers:
     ```
     http://localhost:8082/*
     http://127.0.0.1:8082/*
     http://localhost:*
     http://127.0.0.1:*
     ```
4. Under **API restrictions**:
   - Select **Restrict key**
   - Check ✓ **Google Civic Information API**
5. Click **Save**
6. Wait 1-2 minutes for changes to take effect

## 🎯 How to Use

1. **Enter an address** in the search box (default: White House address)
2. **Click "Search Representatives"**
3. **View results** showing:
   - Official names and photos
   - Office/position titles
   - Political party
   - Contact information (phone, email, address)
   - Social media links
   - Official websites

## 🐛 Troubleshooting

### Error: "API key not configured"
- Edit `config.js` and add your API key

### Error: "API returned 404: Method not found"
- The Google Civic Information API is not enabled
- Go to Google Cloud Console and enable it

### Error: "API returned 403: Forbidden"
- Your API key restrictions are blocking the request
- Check HTTP referrer restrictions in Google Cloud Console
- Make sure you're running from `http://localhost:8082`

### Error: "No representatives found"
- Try a different, more specific address
- Include city, state, and ZIP code

## 📁 File Structure

```
civic-api-test/
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── app.js          # Application logic
├── config.js       # API configuration (ADD YOUR KEY HERE)
└── README.md       # This file
```

## 🔒 Security Notes

- **Never commit `config.js` with your real API key** to a public repository
- The API key in this test app is exposed in the browser (client-side)
- For production apps, use a backend server to protect your API key
- Always set HTTP referrer restrictions on your API key

## 📚 API Documentation

- [Google Civic Information API Documentation](https://developers.google.com/civic-information)
- [API Reference](https://developers.google.com/civic-information/docs/v2)

## ✅ Expected Results

When working correctly, you should see:
- ✅ API Key Configured (green status)
- A list of officials with their information
- Photos, contact details, and social media links
- Clean, formatted display of all data

## 🆘 Need Help?

1. Check the browser console (F12) for detailed error messages
2. Verify your API key is correct in `config.js`
3. Ensure the API is enabled in Google Cloud Console
4. Confirm you're running from a local web server on port 8082
5. Wait 1-2 minutes after changing API key restrictions

---

**Happy Testing! 🎉**
