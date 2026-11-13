Traditional programs follow rules a person wrote; machine learning programs learn rules from examples. In this lesson you will see why learning patterns beats matching exact inputs, and you will walk through the six stages of the ML pipeline using a tiny movie classifier.

## Pixel matching versus pattern matching

Imagine building a cat detector by storing every cat photo you own and checking whether a new photo matches one pixel for pixel. It fails at once: a slightly different angle, lighting or crop changes almost every pixel. Exact matching only recognises what it has already seen.

A person recognises cats from **patterns**: pointed ears, whiskers, a certain body shape. These survive changes in angle and lighting. Machine learning aims for the same thing. Instead of memorising inputs, a model learns a function that maps general characteristics of the input to an output, so it can handle examples it has never seen. That ability is called **generalisation**, and almost every idea in this module exists to improve or measure it.

## The ML pipeline

Every supervised ML project, from spam filters to medical imaging, follows the same stages.

| Stage | Question it answers | Movie example |
|---|---|---|
| Data | What examples do we learn from? | Films labelled action or romance |
| Features | How do we describe each example as numbers? | Fight scenes, kissing scenes |
| Model | What family of functions can we learn? | k-nearest neighbours |
| Training | How do we fit the model to the data? | Store examples, measure distances |
| Prediction | What does it say about new inputs? | Label an unseen film |
| Evaluation | How good is it on data it has not seen? | Accuracy on held-out films |

### Data and features

Data quality limits everything that follows. Labels must be correct and the examples should resemble what the model will meet in production. Features turn raw input into numbers. Choosing them well, called feature engineering, often matters more than the choice of algorithm. In deep learning the network learns its own features from raw input, which is a large part of its power.

### Model, training and prediction

A model is a family of possible functions with adjustable parameters. Training searches for parameter values that fit the training examples. Prediction applies the fitted function to new inputs. In scikit-learn these are always `fit` and `predict`.

```python
from sklearn.neighbors import KNeighborsClassifier

# features: [fight scenes, kissing scenes]
X = [[12, 1], [9, 0], [15, 2], [1, 8], [0, 11], [2, 7]]
y = ["action", "action", "action", "romance", "romance", "romance"]

model = KNeighborsClassifier(n_neighbors=3).fit(X, y)
print(model.predict([[10, 2], [1, 9]]))  # ['action' 'romance']
```

The model has never seen a film with exactly 10 fights and 2 kisses, yet it classifies it sensibly because the new point lies near the action films. That is pattern matching in two dimensions.

### Evaluation

A model that scores well only on its training data has memorised rather than learned. Evaluation therefore always uses examples held back from training, which you will study in detail later in this module.

## Common mistakes

- Skipping straight to model choice while the data is small, noisy or unrepresentative.
- Using features that will not be available at prediction time, such as box-office takings to classify a film before release. This is called **data leakage**.
- Judging a model on the same examples it was trained on.

## Practice

Add a "comedy" class with features `[3, 3]`, `[2, 2]` and `[4, 3]` to the movie data, retrain with `n_neighbors=1` and predict for `[3, 2]`.

**Solution**

```python
X += [[3, 3], [2, 2], [4, 3]]
y += ["comedy"] * 3
model = KNeighborsClassifier(n_neighbors=1).fit(X, y)
print(model.predict([[3, 2]]))  # ['comedy']
```

## Key takeaways

- ML learns general patterns from examples instead of matching exact inputs, which lets it generalise.
- The pipeline is data, features, model, training, prediction and evaluation.
- Good data and features usually matter more than the choice of algorithm.
- Always evaluate on data the model did not see during training.
