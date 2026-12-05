
from flask import Flask, request, jsonify
import joblib
import pandas as pd
import numpy as np
import os
import sys

BASE_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..")
)
sys.path.insert(0, BASE_DIR)

from preprocessing import Winsorizer

app = Flask(__name__)

MODEL_PATH = os.path.join(BASE_DIR, "models", "xgboost_model.pkl")
model = joblib.load(MODEL_PATH)

FEATURES = [
    "ret_1", "ret_2", "ret_5", "vol_24",
    "range", "close_pos", "sma_ratio", "hour"
]


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "EUR/USD Prediction API is running!",
        "status": "success"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        if not isinstance(data, dict):
            return jsonify({"error": "Expected a JSON object"}), 400

        missing = [f for f in FEATURES if f not in data]

        if missing:
            return jsonify({
                "error": "Missing required features",
                "missing_features": missing
            }), 400

        values = [float(data[f]) for f in FEATURES]

        if not np.isfinite(values).all():
            return jsonify({"error": "All values must be finite numbers"}), 400

        if not 0 <= values[5] <= 1:
            return jsonify({"error": "close_pos must be between 0 and 1"}), 400

        if not 0 <= values[7] <= 23 or not values[7].is_integer():
            return jsonify({"error": "hour must be an integer between 0 and 23"}), 400

        input_data = np.array([values])

        prediction = int(model.predict(input_data)[0])
        probability = float(model.predict_proba(input_data)[0][1])

        return jsonify({
            "prediction": prediction,
            "direction": "Hausse" if prediction == 1 else "Baisse",
            "probability_of_rise": round(probability, 4)
        })

    except (ValueError, TypeError):
        return jsonify({"error": "Feature values must be valid numbers"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
