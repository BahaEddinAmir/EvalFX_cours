
const classMetrics = [
  {
    name: "Baisse (0)",
    precision: "52%",
    recall: "55%",
    f1: "53%",
    support: "10,040"
  },
  {
    name: "Hausse (1)",
    precision: "52%",
    recall: "48%",
    f1: "50%",
    support: "9,950"
  }
];

function Performance() {
  return (
    <section className="performance-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">MODEL EVALUATION</span>
          <h1>Performance</h1>
          <p>Evaluation of the XGBoost model on the test dataset.</p>
        </div>
      </div>

      <div className="performance-stats">
        <div className="panel performance-stat">
          <span>Accuracy</span>
          <h2>51.63%</h2>
          <p>Correct predictions</p>
        </div>

        <div className="panel performance-stat">
          <span>ROC-AUC</span>
          <h2>0.5273</h2>
          <p>Classification discrimination</p>
        </div>

        <div className="panel performance-stat">
          <span>Test samples</span>
          <h2>19,990</h2>
          <p>Evaluation dataset</p>
        </div>
      </div>

      <div className="panel performance-table-panel">
        <div className="panel-heading">
          <div>
            <h2>Classification Report</h2>
            <p>Performance by actual class</p>
          </div>
          <span className="model-name">XGBoost</span>
        </div>

        <div className="performance-table-wrapper">
          <table className="performance-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1-score</th>
                <th>Support</th>
              </tr>
            </thead>

            <tbody>
              {classMetrics.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.precision}</td>
                  <td>{item.recall}</td>
                  <td>{item.f1}</td>
                  <td>{item.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="average-metrics">
          <div>
            <span>Macro Average</span>
            <strong>52%</strong>
          </div>
          <div>
            <span>Weighted Average</span>
            <strong>52%</strong>
          </div>
          <div>
            <span>Overall Accuracy</span>
            <strong>51.63%</strong>
          </div>
        </div>
      </div>

      <div className="panel performance-interpretation">
        <h3>Performance Interpretation</h3>

        <p>
          The model achieved an accuracy of 51.63%, a weighted
          F1-score of 51.57%, and a ROC-AUC score of 0.5273
          on the test dataset.
        </p>

        <p>
          The recall for Baisse (55%) is higher than the recall
          for Hausse (48%). This indicates that the model identifies
          falling candles slightly better than rising candles.
        </p>

        <p>
          Overall, the results show limited predictive power.
          Although the model performs slightly above the dummy
          baseline, its predictive ability remains weak. The
          fine-tuning process did not demonstrate a statistically
          significant improvement over the baseline XGBoost model
          on the test AUC.
        </p>
      </div>
    </section>
  );
}

export default Performance;
