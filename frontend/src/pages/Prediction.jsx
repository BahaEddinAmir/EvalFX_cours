
import { useState } from "react";
import {
  BrainCircuit,
  TrendingUp,
  TrendingDown,
  LoaderCircle,
  AlertCircle,
  Activity
} from "lucide-react";

const initialValues = {
  ret_1: "",
  ret_2: "",
  ret_5: "",
  vol_24: "",
  range: "",
  close_pos: "",
  sma_ratio: "",
  hour: ""
};

const fields = [
  { name: "ret_1", label: "Return — 1 period", description: "Price return over one period" },
  { name: "ret_2", label: "Return — 2 periods", description: "Price return over two periods" },
  { name: "ret_5", label: "Return — 5 periods", description: "Price return over five periods" },
  { name: "vol_24", label: "Volatility — 24 periods", description: "Rolling standard deviation of returns" },
  { name: "range", label: "Candle range", description: "High-low range divided by close" },
  { name: "close_pos", label: "Close position", description: "Closing price position between low and high" },
  { name: "sma_ratio", label: "SMA ratio", description: "10-period average divided by 50-period average" },
  { name: "hour", label: "Hour", description: "Candle hour, from 0 to 23", min: 0, max: 23, step: 1 }
];

function Prediction() {
  const [values, setValues] = useState(initialValues);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const missing = fields.filter((field) => values[field.name].trim() === "");

    if (missing.length > 0) {
      setError("Please fill in all eight features.");
      return;
    }

    const payload = Object.fromEntries(
      fields.map((field) => [field.name, Number(values[field.name])])
    );

    if (!Object.values(payload).every(Number.isFinite)) {
      setError("Please enter valid numerical values.");
      return;
    }

    if (payload.close_pos < 0 || payload.close_pos > 1) {
      setError("Close position must be between 0 and 1.");
      return;
    }

    if (!Number.isInteger(payload.hour) || payload.hour < 0 || payload.hour > 23) {
      setError("Hour must be an integer between 0 and 23.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction request failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message.includes("Failed to fetch")
          ? "Cannot connect to the Flask API. Make sure the backend is running on port 5000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="prediction-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">MACHINE LEARNING</span>
          <h2>EUR/USD Prediction</h2>
          <p>Enter the engineered features to predict the next candle direction.</p>
        </div>

        <div className="model-status">
          <span className="status-dot"></span>
          XGBoost model
        </div>
      </div>

      <div className="prediction-layout">
        <section className="panel prediction-form-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">MODEL INPUT</span>
              <h3>Feature Configuration</h3>
            </div>
            <BrainCircuit size={22} />
          </div>

          <div className="input-note">
            <Activity size={17} />
            <span>All eight numerical features are required by the model.</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="feature-grid">
              {fields.map((field) => (
                <div className="feature-field" key={field.name}>
                  <label htmlFor={field.name}>{field.label}</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="number"
                    step={field.step || "any"}
                    min={field.min}
                    max={field.max}
                    value={values[field.name]}
                    onChange={handleChange}
                    placeholder="Enter value"
                  />
                  <small>{field.description}</small>
                </div>
              ))}
            </div>

            {error && (
              <div className="prediction-error">
                <AlertCircle size={17} />
                <span>{error}</span>
              </div>
            )}

            <button className="predict-button" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle className="spin" size={19} />
                  Processing prediction...
                </>
              ) : (
                <>
                  <BrainCircuit size={19} />
                  Predict EUR/USD Direction
                </>
              )}
            </button>
          </form>
        </section>

        <section className="panel prediction-result-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">MODEL OUTPUT</span>
              <h3>Prediction Result</h3>
            </div>
            <Activity size={22} />
          </div>

          {!result ? (
            <div className="empty-result">
              <div className="empty-result-icon">
                <BrainCircuit size={34} />
              </div>
              <h3>Waiting for prediction</h3>
              <p>
                Complete the eight input fields and run the model
                to see its prediction here.
              </p>
            </div>
          ) : (
            <div className="result-content">
              <span className="result-label">PREDICTED DIRECTION</span>

              <div className={`direction-result ${result.prediction === 1 ? "rise" : "fall"}`}>
                {result.prediction === 1 ? (
                  <TrendingUp size={34} />
                ) : (
                  <TrendingDown size={34} />
                )}
                <strong>{result.direction}</strong>
              </div>

              <div className="probability-section">
                <div className="probability-heading">
                  <span>Probability of rise</span>
                  <strong>
                    {(result.probability_of_rise * 100).toFixed(2)}%
                  </strong>
                </div>

                <div className="probability-track">
                  <div
                    className="probability-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, result.probability_of_rise * 100))}%`
                    }}
                  />
                </div>
              </div>

              <div className="result-details">
                <div>
                  <span>Predicted class</span>
                  <strong>{result.prediction}</strong>
                </div>
                <div>
                  <span>Model</span>
                  <strong>XGBoost</strong>
                </div>
              </div>

              <p className="result-disclaimer">
                Experimental model output. This prediction is not a guarantee
                of future market movement or financial advice.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Prediction;
