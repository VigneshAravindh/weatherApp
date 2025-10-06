from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

API_KEY = "6505cc3a756e241b42abc120cf631628"

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/weather")
def weather():
    city = request.args.get("city")
    lat = request.args.get("lat")
    lon = request.args.get("lon")

    if city:
        url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
    elif lat and lon:
        url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric"
    else:
        return jsonify({"error": "City or coordinates required"}), 400

    try:
        res = requests.get(url)
        data = res.json()
        # Check OpenWeatherMap response
        if res.status_code != 200 or data.get("cod") != 200:
            return jsonify({"error": data.get("message", "Weather not found")}), 404
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, port=8080)
