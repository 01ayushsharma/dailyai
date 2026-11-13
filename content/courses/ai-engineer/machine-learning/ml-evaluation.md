A model is only useful if it performs well on data it has never seen. In this lesson you will learn to hold out test data, use cross-validation, recognise overfitting and underfitting, and choose the right metric for classification and regression problems.

## Train/test split

If you score a model on the data it learned from, you measure memory, not skill. The standard fix is to hold back part of the data, typically 20%, as a **test set** that is used once, at the end. For classification, pass `stratify=y` so both sets keep the same class balance.

When you also need to tune settings such as tree depth, carve out a **validation set** from the training data, or use cross-validation. Tuning against the test set quietly leaks it into training.

## Cross-validation

A single split can be lucky or unlucky. **k-fold cross-validation** splits the data into k parts, trains on k-1 and tests on the remaining one, and repeats k times. The mean score is more reliable and the spread shows how stable the model is.

```python
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
scores = cross_val_score(make_pipeline(StandardScaler(), LogisticRegression()), X, y, cv=5)
print(scores.round(3), round(scores.mean(), 3))  # [0.982 0.982 0.974 0.974 0.991] 0.981
```

## Overfitting and underfitting

- **Underfitting:** the model is too simple to capture the pattern. Training and test scores are both poor.
- **Overfitting:** the model is so flexible it learns noise in the training data. Training score is excellent but test score falls.

Training decision trees of increasing depth on the breast cancer data shows both:

| Max depth | Train accuracy | Test accuracy | Diagnosis |
|---|---|---|---|
| 1 | 0.923 | 0.921 | Underfitting |
| 3 | 0.976 | 0.939 | Good balance |
| Unlimited | 1.000 | 0.912 | Overfitting |

Fixes for overfitting include more data, simpler models and regularisation. Fixes for underfitting include richer features or a more expressive model.

## Classification metrics

Accuracy is the share of correct predictions, but it misleads on imbalanced data: if 1% of transactions are fraud, predicting "not fraud" every time scores 99%. Use the confusion matrix counts of true and false positives and negatives (TP, FP, TN, FN):

```text
precision = TP / (TP + FP)   of everything flagged, how much was right?
recall    = TP / (TP + FN)   of all real positives, how many did we catch?
F1        = 2 * precision * recall / (precision + recall)
```

- Favour **precision** when false alarms are costly, such as blocking legitimate payments.
- Favour **recall** when misses are costly, such as screening for disease.
- **ROC-AUC** measures how well predicted probabilities rank positives above negatives across all thresholds: 0.5 is random, 1.0 is perfect.

## Regression metrics

- **MAE** (mean absolute error): average size of the error, in the target's units. Easy to explain.
- **RMSE** (root mean squared error): squares errors before averaging, so large mistakes count more. RMSE is always at least as large as MAE.

## Common mistakes

- Fitting a scaler or feature selector on all the data before splitting, which leaks test information.
- Reporting only accuracy on an imbalanced problem.
- Tuning repeatedly against the test set until it looks good.

## Practice

Using `X` and `y` above, split with `random_state=42` and `stratify=y`, fit the scaled logistic regression, and print recall on the test set.

**Solution**

```python
from sklearn.model_selection import train_test_split
from sklearn.metrics import recall_score

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
clf = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_tr, y_tr)
print(round(recall_score(y_te, clf.predict(X_te)), 3))  # 0.986
```

## Key takeaways

- Keep a test set untouched until the end, and use cross-validation for reliable estimates.
- A large gap between training and test scores signals overfitting; low scores on both signal underfitting.
- Choose precision, recall, F1 or ROC-AUC based on the cost of each kind of error.
- MAE is easy to explain; RMSE punishes large errors more heavily.
