
import {
  BrainCircuit,
  Target,
  Database,
  Workflow,
  Code2,
  TrendingUp,
  TrendingDown,
  Layers,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
  Server,
  Monitor
} from "lucide-react";

function About() {
  const features = [
    "ret_1",
    "ret_2",
    "ret_5",
    "vol_24",
    "range",
    "close_pos",
    "sma_ratio",
    "hour"
  ];

  const technologies = [
    {
      icon: Code2,
      name: "Python",
      description: "Main programming language"
    },
    {
      icon: Database,
      name: "Pandas & NumPy",
      description: "Data manipulation and numerical processing"
    },
    {
      icon: BrainCircuit,
      name: "Scikit-learn & XGBoost",
      description: "Model training and evaluation"
    },
    {
      icon: Server,
      name: "Flask",
      description: "Backend REST API"
    },
    {
      icon: Monitor,
      name: "React",
      description: "Interactive frontend interface"
    },
    {
      icon: Layers,
      name: "Vite",
      description: "Frontend development environment"
    }
  ];

  return (
    <div className="about-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">PROJECT INFORMATION</span>
          <h2>About EvalFX</h2>
          <p>
            Understanding the project, its methodology, and the
            technology behind EUR/USD direction prediction.
          </p>
        </div>

        <div className="about-status">
          <span className="status-dot"></span>
          Machine Learning Project
        </div>
      </div>

      {/* Project introduction */}
      <section className="panel about-hero">
        <div className="about-hero-icon">
          <BrainCircuit size={34} />
        </div>

        <div className="about-hero-content">
          <span className="eyebrow">INTRODUCTION</span>
          <h3>What is EvalFX?</h3>
          <p>
            EvalFX is a machine learning project designed to analyze
            historical EUR/USD market data and predict the direction
            of the next hourly candle. It uses an XGBoost classification
            model to estimate whether the next candle will move upward
            or downward.
          </p>
        </div>
      </section>

      {/* Objective and prediction classes */}
      <div className="about-section-heading">
        <span className="eyebrow">PROJECT OBJECTIVE</span>
        <h3>What does the model predict?</h3>
      </div>

      <div className="about-two-column">
        <section className="panel about-info-card">
          <div className="about-card-icon blue">
            <Target size={22} />
          </div>
          <h3>Prediction Objective</h3>
          <p>
            The objective is to classify the direction of the next
            hourly EUR/USD candle using engineered market features.
            The model analyzes the input variables and returns a
            predicted class.
          </p>
        </section>

        <section className="panel about-info-card">
          <div className="about-card-icon purple">
            <Workflow size={22} />
          </div>
          <h3>Prediction Workflow</h3>
          <p>
            Market features are submitted through the React interface.
            The Flask API processes the request, prepares the input,
            and sends it to the trained XGBoost model. The prediction
            is then returned to the interface.
          </p>
        </section>
      </div>

      <div className="about-prediction-grid">
        <div className="panel prediction-class-card">
          <div className="prediction-class-icon up">
            <TrendingUp size={24} />
          </div>
          <div>
            <span className="eyebrow">CLASS 1</span>
            <h3>Hausse</h3>
            <p>Predicted upward movement.</p>
          </div>
        </div>

        <div className="panel prediction-class-card">
          <div className="prediction-class-icon down">
            <TrendingDown size={24} />
          </div>
          <div>
            <span className="eyebrow">CLASS 0</span>
            <h3>Baisse</h3>
            <p>Predicted downward movement.</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="about-section-heading">
        <span className="eyebrow">DATA & INPUTS</span>
        <h3>Model input features</h3>
        <p>
          The model uses eight engineered numerical features derived
          from market data.
        </p>
      </div>

      <section className="panel about-features-panel">
        <div className="about-features-header">
          <div className="about-card-icon blue">
            <Database size={22} />
          </div>
          <div>
            <h3>Engineered Features</h3>
            <p>Eight variables used by the XGBoost classifier.</p>
          </div>
          <span className="feature-count">08 FEATURES</span>
        </div>

        <div className="about-features-list">
          {features.map((feature, index) => (
            <div className="about-feature-item" key={feature}>
              <span className="feature-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <code>{feature}</code>
              <CheckCircle2 size={16} />
            </div>
          ))}
        </div>
      </section>

      {/* Model */}
      <div className="about-section-heading">
        <span className="eyebrow">MACHINE LEARNING</span>
        <h3>Model and methodology</h3>
      </div>

      <section className="panel about-model-panel">
        <div className="about-model-main">
          <div className="about-model-icon">
            <BrainCircuit size={28} />
          </div>
          <div>
            <span className="eyebrow">SELECTED MODEL</span>
            <h3>XGBoost Classifier</h3>
            <p>
              A supervised machine learning algorithm used for
              binary classification.
            </p>
          </div>
        </div>

        <div className="about-model-parameters">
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
            <span>Problem type</span>
            <strong>Classification</strong>
          </div>
        </div>
      </section>

      {/* Performance */}
      <div className="about-section-heading">
        <span className="eyebrow">MODEL EVALUATION</span>
        <h3>Performance at a glance</h3>
      </div>

      <div className="about-metrics-grid">
        <div className="panel about-metric-card">
          <Target size={20} />
          <span>Accuracy</span>
          <strong>51.63%</strong>
          <small>Test set</small>
        </div>

        <div className="panel about-metric-card">
          <BarChart3 size={20} />
          <span>ROC-AUC</span>
          <strong>0.5273</strong>
          <small>Test set</small>
        </div>

        <div className="panel about-metric-card">
          <CheckCircle2 size={20} />
          <span>Weighted F1-score</span>
          <strong>51.57%</strong>
          <small>Test set</small>
        </div>
      </div>

      {/* Technologies */}
      <div className="about-section-heading">
        <span className="eyebrow">DEVELOPMENT STACK</span>
        <h3>Technologies used</h3>
      </div>

      <div className="about-tech-grid">
        {technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <div className="panel about-tech-card" key={tech.name}>
              <div className="about-tech-icon">
                <Icon size={21} />
              </div>
              <div>
                <h4>{tech.name}</h4>
                <p>{tech.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Limitations */}
      <section className="panel about-limitations">
        <div className="about-limitations-icon">
          <AlertTriangle size={22} />
        </div>
        <div>
          <span className="eyebrow">IMPORTANT NOTE</span>
          <h3>Limitations and responsible use</h3>
          <p>
            The current model has limited predictive power, with
            test accuracy of 51.63% and ROC-AUC of 0.5273.
            These results indicate performance only slightly above
            random classification. Predictions are experimental,
            do not guarantee future market movements, and should
            not be considered financial advice or trading signals.
          </p>
        </div>
      </section>

      <div className="about-footer">
        <strong>EvalFX</strong>
        <span>EUR/USD Hourly Direction Classification</span>
        <span>Machine Learning Project</span>
      </div>
    </div>
  );
}

export default About;
