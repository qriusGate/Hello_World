import os
import logging
from flask import Flask, render_template, send_from_directory
from datetime import datetime, timedelta

# Configure logging
logging.basicConfig(level=logging.DEBUG)

# Create the app
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key")

@app.route('/')
def index():
    """Serve the main portfolio page"""
    response = render_template('index.html')
    # Add caching headers for better performance
    resp = app.make_response(response)
    resp.headers['Cache-Control'] = 'public, max-age=3600'  # Cache for 1 hour
    return resp

@app.route('/static/<path:filename>')
def static_files(filename):
    """Serve static files with proper caching headers"""
    response = send_from_directory('static', filename)
    
    # Set aggressive caching for static assets
    if filename.endswith(('.css', '.js', '.svg', '.png', '.jpg', '.jpeg', '.webp')):
        response.headers['Cache-Control'] = 'public, max-age=31536000'  # 1 year
        response.headers['Expires'] = (datetime.now() + timedelta(days=365)).strftime('%a, %d %b %Y %H:%M:%S GMT')
    
    # Enable compression for text-based files
    if filename.endswith(('.css', '.js', '.svg', '.html')):
        response.headers['Content-Encoding'] = 'gzip'
    
    return response

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors gracefully"""
    return render_template('index.html'), 200  # Redirect to main page for SPA-like behavior

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
