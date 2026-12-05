
import numpy as np
from sklearn.base import BaseEstimator, TransformerMixin


class Winsorizer(BaseEstimator, TransformerMixin):
    # Écrête certaines colonnes aux quantiles appris sur les données d'entraînement uniquement
    def __init__(self, cols=None, low=0.001, high=0.999):
        self.cols = cols
        self.low = low
        self.high = high

    def fit(self, X, y=None):
        X = np.asarray(X, dtype=float)
        self.cols_ = list(range(X.shape[1])) if self.cols is None else list(self.cols)
        self.lo_ = np.quantile(X[:, self.cols_], self.low, axis=0)
        self.hi_ = np.quantile(X[:, self.cols_], self.high, axis=0)
        return self

    def transform(self, X):
        X = np.asarray(X, dtype=float).copy()
        X[:, self.cols_] = np.clip(X[:, self.cols_], self.lo_, self.hi_)
        return X
