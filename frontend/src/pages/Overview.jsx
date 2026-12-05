
import {
  BrainCircuit,
  Target,
  Activity,
  Layers,
  ArrowUpRight,
  CheckCircle2
} from "lucide-react";

import StatCard from "../components/StatCard";

function Overview() {
  const stats = [
        {
            title: "ML MODEL",
            value: "XGBoost",
            description: "Fine-tuned classification model",
            icon: BrainCircuit,
            accent: "blue"
        },
        {
            title: "ACCURACY",
            value: "51.63%",
            description: "Test set classification accuracy",
            icon: Target,
            accent: "purple"
        },
        {
            title: "ROC-AUC",
            value: "0.5273",
            description: "Test set evaluation score",
            icon: Activity,
            accent: "green"
        },
        {
            title: "INPUT FEATURES",
            value: "08",
            description: "Engineered numerical variables",
            icon: Layers,
            accent: "orange"
        }
    ];

  return (
    <div className="overview-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">DASHBOARD</span>
          <h2>Overview</h2>
          <p>
            Monitor your EUR/USD machine learning prediction system.
          </p>
        </div>

        <div className="model-status">
          <span className="status-dot"></span>
          Model loaded
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="overview-grid">
        <section className="panel model-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">MODEL INFORMATION</span>
              <h3>Prediction Engine</h3>
            </div>
            <BrainCircuit size={22} />
          </div>

          <div className="model-name">
            <div className="large-model-icon">
              <BrainCircuit size={27} />
            </div>
            <div>
              <h2>XGBoost Classifier</h2>
              <span>Supervised Machine Learning</span>
            </div>
          </div>

          <div className="model-details">
            <div>
              <span>Max depth</span>
              <strong>3</strong>
            </div>
            <div>
              <span>Learning rate</span>
              <strong>0.05</strong>
            </div>
            <div>
              <span>Estimators</span>
              <strong>100</strong>
            </div>
            <div>
              <span>Task</span>
              <strong>Binary classification</strong>
            </div>
          </div>
        </section>

        <section className="panel objective-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">PROJECT OBJECTIVE</span>
              <h3>EUR/USD Direction</h3>
            </div>
            <ArrowUpRight size={21} />
          </div>

          <p className="objective-description">
            Predict whether the next hourly EUR/USD candle will
            close higher than the current candle.
          </p>

          <div className="objective-targets">
            <div>
              <CheckCircle2 size={17} />
              <span>Predict upward movement</span>
            </div>
            <div>
              <CheckCircle2 size={17} />
              <span>Predict downward or unchanged movement</span>
            </div>
            <div>
              <CheckCircle2 size={17} />
              <span>Estimate probability of a rise</span>
            </div>
          </div>

          <div className="disclaimer">
            <strong>Research note</strong>
            <p>
              The model currently shows limited predictive power.
              Its outputs are experimental and are not financial advice.
            </p>
          </div>
        </section>
      </div>

      <div className="overview-footer">
        <span>EvalFX · Machine Learning Project</span>
        <span>EUR/USD hourly direction classification</span>
      </div>
    </div>
  );
}

export default Overview;
