import os
from flask import Flask, jsonify
import requests
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

API_KEY = os.environ.get("MARKETSTACK_API_KEY")
if not API_KEY:
    raise ValueError("No MARKETSTACK_API_KEY set for Flask application")

API_URL = "https://api.marketstack.com/v2/eod"

@app.route("/api/stock/<string:symbol>")
def get_stock_data(symbol):
    params = {
        "access_key": API_KEY,
        "symbols": symbol,
    }
    try:
        response = requests.get(API_URL, params=params)
        response.raise_for_status()  # Raise an exception for bad status codes
        data = response.json()
        return jsonify(data)
    except requests.exceptions.RequestException as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
