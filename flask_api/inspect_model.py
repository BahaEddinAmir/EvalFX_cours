
import os
import sys
import joblib

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, BASE_DIR)

from preprocessing import Winsorizer

model = joblib.load(
    os.path.join(BASE_DIR, "models", "xgboost_model.pkl")
)

classifier = model.named_steps["clf"]

print("\n========== XGBOOST INFORMATION ==========")

print("Number of features:", classifier.n_features_in_)

print("\nFeature names:")
print(getattr(classifier, "feature_names_in_", "Not available"))

print("\nComplete pipeline:")
print(model)
