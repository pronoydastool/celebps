# backend/server.py
import os
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from backend.data import APP_DATA

# Determine the root directory of the project (one level up from backend)
# This is where index.html, css/, js/, assets/ reside.
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

app = Flask(__name__, static_folder=PROJECT_ROOT, static_url_path='')

# Enable CORS for all routes, or specify origins if needed
CORS(app)

@app.route('/api/data')
def get_app_data():
    return jsonify(APP_DATA)

# Route for serving index.html from the project root
@app.route('/')
def serve_index():
    return send_from_directory(PROJECT_ROOT, 'index.html')

# Route for serving other static files (js, css, assets)
# This will catch paths like /js/main.js, /css/style.css
@app.route('/<path:filename>')
def serve_static_files(filename):
    return send_from_directory(PROJECT_ROOT, filename)

# More specific routes for common static directories if needed,
# although the above route should generally cover them.
@app.route('/js/<path:filename>')
def serve_js(filename):
    return send_from_directory(os.path.join(PROJECT_ROOT, 'js'), filename)

@app.route('/css/<path:filename>')
def serve_css(filename):
    return send_from_directory(os.path.join(PROJECT_ROOT, 'css'), filename)

@app.route('/assets/<path:filename>')
def serve_assets(filename):
    # This route is added in anticipation of creating the assets folder
    return send_from_directory(os.path.join(PROJECT_ROOT, 'assets'), filename)

if __name__ == '__main__':
    # This is for local development, Gunicorn will be used in production
    app.run(host='127.0.0.1', port=8001, debug=True)
