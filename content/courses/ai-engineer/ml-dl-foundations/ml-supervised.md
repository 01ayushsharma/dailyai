Most supervised problems are one of two kinds: predicting a number or predicting a category. In this lesson you will learn to tell regression from classification, train both with scikit-learn on built-in datasets, and read their outputs correctly.

## Two kinds of supervised learning

Supervised learning means every training example comes with the correct answer, called the **label** or **target**.

| | Regression | Classification |
|---|---|---|
| Output | A continuous number | One of a fixed set of classes |
| Examples | House price, delivery time, disease progression | Spam or not, tumour type, sentiment |
| Typical models | Linear regression, random forest regressor | Logistic regression, random forest classifier |
| Typical metrics | MAE, RMSE | Accuracy, precision, recall, F1 |

A useful test: if averaging two answers makes sense (averaging 200 and 300 pounds gives 250), it is regression. If it does not (the average of "cat" and "dog" is meaningless), it is classification.

## Regression with linear regression

Linear regression predicts the target as a weighted sum of the features plus a constant, `w1*x1 + w2*x2 + ... + b`. Training finds the weights that minimise the squared error between predictions and true values. The diabetes dataset has ten health measurements per patient and a number describing disease progression a year later.

```python
from sklearn.datasets import load_diabetes
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error

X, y = load_diabetes(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
reg = LinearRegression().fit(X_tr, y_tr)
print(round(mean_absolute_error(y_te, reg.predict(X_te)), 1))  # 42.8
```

On average the prediction is about 43 units away from the truth. Whether that is good depends on the scale of the target and on what a simple baseline, such as always predicting the mean, would achieve.

## Classification with logistic regression

Despite its name, logistic regression is a classifier. It computes the same weighted sum, then squashes it through the **sigmoid** function into a probability between 0 and 1. If the probability is above a threshold, usually 0.5, it predicts the positive class.

The breast cancer dataset has 30 measurements of cell nuclei and labels each tumour as malignant (0) or benign (1). Logistic regression is sensitive to feature scale, so we chain a `StandardScaler` in front using a pipeline.

```python
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

Xb, yb = load_breast_cancer(return_X_y=True)
Xb_tr, Xb_te, yb_tr, yb_te = train_test_split(Xb, yb, test_size=0.2, random_state=42, stratify=yb)
clf = make_pipeline(StandardScaler(), LogisticRegression()).fit(Xb_tr, yb_tr)
print(round(clf.score(Xb_te, yb_te), 3))  # 0.982
```

`predict_proba` returns the probability of each class, which is often more useful than the hard label because you can choose your own threshold.

## Interview tip

Be ready to explain why scaling matters: models that use weighted sums or distances treat a feature measured in thousands as more important than one measured in fractions. Fitting the scaler inside a pipeline also ensures it learns its mean and spread only from training data, avoiding leakage.

## Practice

Train a `RandomForestRegressor(random_state=42)` on the same diabetes split and compare its MAE with linear regression.

**Solution**

```python
from sklearn.ensemble import RandomForestRegressor

rf = RandomForestRegressor(random_state=42).fit(X_tr, y_tr)
print(round(mean_absolute_error(y_te, rf.predict(X_te)), 1))  # 44.1 - no better here
```

## Key takeaways

- Regression predicts numbers; classification predicts categories.
- Linear regression fits a weighted sum; logistic regression turns that sum into a probability.
- Scale features for linear and distance-based models, ideally inside a pipeline.
- Compare every model with a simple baseline before trusting its score.
