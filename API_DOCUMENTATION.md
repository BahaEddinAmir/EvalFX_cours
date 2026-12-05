# EvalFX — API Documentation

## 1. Project Overview

EvalFX is a Machine Learning application designed to predict the next hourly EUR/USD price direction.

The application uses an XGBoost classification model deployed through a Flask REST API. A React web interface allows users to enter input features and receive predictions.

## 2. Technologies Used

- Python
- Flask — API development
- XGBoost — Machine Learning model
- Scikit-learn — preprocessing and model pipeline
- Joblib — model serialization
- React — frontend application
- JSON — data exchange format

## 3. API Configuration

**Base URL (local development):**

`http://127.0.0.1:5000`

**API framework:** Flask

**Communication format:** JSON

## 4. Available Endpoints

### 4.1 Health Check

- **Method:** GET
- **Endpoint:** `/`
- **Purpose:** Check whether the Flask API is running.

### 4.2 Prediction

- **Method:** POST
- **Endpoint:** `/predict`
- **Content-Type:** `application/json`

**Purpose:** Receive input features, process them using the trained XGBoost model, and return the predicted EUR/USD direction.

## 5. Input Parameters

The prediction endpoint requires eight numerical features.

| Feature | Description |
|---|---|
| `ret_1` | Return over one period |
| `ret_2` | Return over two periods |
| `ret_5` | Return over five periods |
| `vol_24` | Rolling volatility over 24 periods |
| `range` | Relative difference between high and low prices |
| `close_pos` | Closing price position within the candle range |
| `sma_ratio` | Ratio between 10-period and 50-period moving averages |
| `hour` | Hour of the observation (0–23) |

All eight features must be provided as valid numerical values.

### Example Request

```json
{
  "ret_1": 0.0005,
  "ret_2": 0.0010,
  "ret_5": -0.0003,
  "vol_24": 0.0012,
  "range": 0.0020,
  "close_pos": 0.75,
  "sma_ratio": 1.001,
  "hour": 14
}
```

## 6. Output Format

The API returns a JSON response containing:

| Field | Description |
|---|---|
| `prediction` | Predicted class (0 or 1) |
| `direction` | Predicted direction (Baisse or Hausse) |
| `probability_of_rise` | Estimated probability of an upward movement |

### Example Response

```json
{
  "prediction": 0,
  "direction": "Baisse",
  "probability_of_rise": 0.4681
}
```

**Interpretation:**

- `0` corresponds to Baisse.
- `1` corresponds to Hausse.
- `probability_of_rise` represents the model's estimated probability of class 1.

## 7. Error Handling

The API validates incoming data before making predictions.

Possible errors include:

- Missing required features.
- Invalid numerical values.
- Invalid or incomplete JSON input.

The API returns an error message when the request cannot be processed.

## 8. API Testing

The API can be tested using PowerShell, Postman, or another HTTP client.

### PowerShell Example

```powershell
$body = @{
    ret_1 = 0.0005
    ret_2 = 0.0010
    ret_5 = -0.0003
    vol_24 = 0.0012
    range = 0.0020
    close_pos = 0.75
    sma_ratio = 1.001
    hour = 14
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "http://127.0.0.1:5000/predict" `
    -Method Post `
    -ContentType "application/json" `
    -Body $body
```

## 9. Execution Instructions

1. Open a terminal in the project directory.
2. Activate the Python virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

3. Navigate to the Flask API directory:

```powershell
cd flask_api
```

4. Start the API:

```powershell
python app.py
```

5. The API will be available at:

`http://127.0.0.1:5000`

## 10. Frontend Integration

The React frontend communicates with the Flask API through the `/api/predict` endpoint.

The Vite development proxy forwards requests to the Flask backend.

The frontend:
1. Collects the eight input features.
2. Validates the entered values.
3. Sends a POST request to the API.
4. Receives the prediction.
5. Displays the predicted EUR/USD direction and probability of rise.

## 11. Conclusion

The Flask API provides an interface between the trained XGBoost classification model and the React web application. It enables users to submit input features and receive predictions in JSON format.

The API is designed for local development and demonstration as part of the EvalFX Machine Learning project.