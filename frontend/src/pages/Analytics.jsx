
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const featureData = [
  { feature: "close_pos", importance: 27.94 },
  { feature: "ret_2", importance: 17.19 },
  { feature: "hour", importance: 13.72 },
  { feature: "ret_5", importance: 10.37 },
  { feature: "sma_ratio", importance: 8.80 },
  { feature: "vol_24", importance: 8.76 },
  { feature: "range", importance: 6.70 },
  { feature: "ret_1", importance: 6.52 }
];

function Analytics() {
  return (
    <section className="analytics-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">MODEL ANALYSIS</span>
          <h1>Analytics</h1>
          <p>
            Explore the performance and feature importance of your XGBoost model.
          </p>
        </div>
      </div>

      <div className="analytics-stats">
        <div className="panel analytics-stat">
          <span>Accuracy</span>
          <h2>51.63%</h2>
          <p>Classification accuracy</p>
        </div>

        <div className="panel analytics-stat">
          <span>ROC-AUC</span>
          <h2>0.5273</h2>
          <p>Discrimination performance</p>
        </div>

        <div className="panel analytics-stat">
          <span>Input Features</span>
          <h2>08</h2>
          <p>Variables used by the model</p>
        </div>
      </div>

      <div className="panel feature-panel">
        <div className="panel-heading">
          <div>
            <h2>Feature Importance</h2>
            <p>Relative importance of each input variable</p>
          </div>
          <span className="model-name">XGBoost</span>
        </div>

        <div className="feature-chart">
          <ResponsiveContainer width="100%" height={360}>
            <BarChart
              data={featureData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 25, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#263247"
              />

              <XAxis
                type="number"
                domain={[0, 30]}
                tickFormatter={(value) => `${value}%`}
                stroke="#8793a8"
              />

              <YAxis
                type="category"
                dataKey="feature"
                width={90}
                stroke="#8793a8"
              />

              <Tooltip
                formatter={(value) => [
                  `${Number(value).toFixed(2)}%`,
                  "Importance"
                ]}
                contentStyle={{
                  background: "#111c2e",
                  border: "1px solid #263247",
                  borderRadius: "8px",
                  color: "#ffffff"
                }}
              />

              <Bar
                dataKey="importance"
                fill="#5488ff"
                radius={[0, 5, 5, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel analytics-note">
        <h3>Model interpretation</h3>

        <p>
          Feature importance indicates the relative contribution
          of each input variable to the XGBoost model's predictions.
          These scores describe how the model uses the features;
          they do not establish a causal relationship with EUR/USD
          price movements.
        </p>

        <p>
          The model achieved 51.63% accuracy and a ROC-AUC of 0.5273
          on the test dataset. These results indicate limited
          predictive performance and should be interpreted cautiously.
        </p>
      </div>
    </section>
  );
}

export default Analytics;
