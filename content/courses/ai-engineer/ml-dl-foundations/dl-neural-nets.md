Neural networks are built from a very simple part repeated many times. In this lesson you will see how a linear classifier becomes a neuron, why non-linear activation functions are essential, and how stacking neurons into layers lets a network learn patterns a straight line cannot.

## Starting from a linear classifier

A linear classifier, such as logistic regression, computes a weighted sum of its inputs plus a bias and compares the result with a threshold:

```text
z = w1*x1 + w2*x2 + ... + b        predict class 1 if z > 0
```

Geometrically, `z = 0` is a straight line (or a flat plane in more dimensions) that splits the input space in two. That works when the classes can be separated by a line, but many real problems cannot. The classic example is XOR: output 1 when exactly one of two inputs is 1. No single straight line separates the points (0,1) and (1,0) from (0,0) and (1,1).

## The artificial neuron

A neuron is the same weighted sum followed by an **activation function**:

```text
output = activation(w1*x1 + w2*x2 + ... + b)
```

The weights say how much each input matters; the bias shifts the threshold. Common activations:

| Activation | Formula | Output range | Typical use |
|---|---|---|---|
| Sigmoid | 1 / (1 + e^-z) | 0 to 1 | Binary output probability |
| Tanh | (e^z - e^-z) / (e^z + e^-z) | -1 to 1 | Older RNNs |
| ReLU | max(0, z) | 0 to infinity | Default for hidden layers |
| Softmax | e^zi / sum of e^zj | Probabilities summing to 1 | Multiclass output |

ReLU is the usual default because it is cheap and its gradient does not shrink towards zero for positive inputs, which keeps training fast in deep networks.

## Why non-linearity matters

If you stack layers without activations, each layer is a linear function of the previous one, and a chain of linear functions is still linear. A hundred linear layers are no more powerful than one. The activation bends the decision boundary, and stacking bent pieces lets the network approximate very complex shapes.

## Layers and networks

Neurons are organised into layers:

- The **input layer** is just the feature values.
- **Hidden layers** each take the previous layer's outputs and produce new features.
- The **output layer** produces the prediction, for example one sigmoid unit for binary classification.

Each hidden layer learns features built from the layer below. In an image network, early layers respond to edges, later ones to textures and object parts. This automatic feature learning is what separates deep learning from classical ML, where you design features by hand.

Here is a two-layer network with hand-picked weights that solves XOR, which no linear classifier can:

```python
import numpy as np

relu = lambda z: np.maximum(0, z)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
W1, b1 = np.array([[1, 1], [1, 1]]), np.array([0, -1])   # hidden layer: 2 neurons
w2, b2 = np.array([1, -2]), 0                             # output neuron
print(relu(X @ W1 + b1) @ w2 + b2)  # [0 1 1 0]
```

The first hidden neuron counts how many inputs are on; the second fires only when both are. Subtracting twice the second from the first gives XOR. In practice the network finds such weights itself through training, which is the subject of the next lesson.

## Common mistakes

- Forgetting the activation between layers, which silently collapses the network to a linear model.
- Using sigmoid in every hidden layer of a deep network, which slows learning.
- Assuming more layers is always better; deeper networks need more data and care to train.

## Practice

Write a function `neuron(x, w, b)` that applies a sigmoid to the weighted sum, and evaluate it for `x=[1, 2]`, `w=[0.5, -0.25]`, `b=0`.

**Solution**

```python
import numpy as np

def neuron(x, w, b):
    return 1 / (1 + np.exp(-(np.dot(x, w) + b)))

print(neuron([1, 2], [0.5, -0.25], 0))  # 0.5
```

## Key takeaways

- A neuron is a weighted sum plus bias passed through an activation function.
- Without non-linear activations, any stack of layers is equivalent to one linear model.
- Hidden layers learn their own features, which is the key strength of deep learning.
- ReLU is the default hidden activation; sigmoid and softmax are used at the output.
