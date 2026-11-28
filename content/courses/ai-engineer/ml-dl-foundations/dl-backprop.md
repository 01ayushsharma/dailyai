A neural network starts with random weights and gets better by repeatedly nudging them to reduce its error. In this lesson you will understand gradient descent, see how backpropagation computes the nudges using the chain rule, and work through a tiny example by hand before letting PyTorch do it for you.

## The loss function

Training needs one number saying how wrong the model is: the **loss**. Regression often uses squared error, `(prediction - target)^2`; classification uses cross-entropy, which heavily penalises confident wrong answers.

## Gradient descent

Picture the loss as a hilly landscape where each position is a setting of the weights. You are blindfolded and want to reach a valley. A sensible strategy: feel the slope under your feet and take a small step downhill. Repeat.

The slope is the **gradient**, the derivative of the loss with respect to each weight. The update rule is `new_weight = weight - learning_rate * gradient`.

- If the gradient is positive, increasing the weight increases the loss, so we decrease it, and vice versa.
- The **learning rate** sets the step size. Too small and training crawls; too large and it overshoots and may diverge.
- In practice we estimate the gradient on a small random **mini-batch** rather than the whole dataset (stochastic gradient descent). Optimisers such as Adam adapt the step size per weight.

## A one-weight example

Take a model `y = w * x` with one example `x = 2`, target `t = 10`, starting weight `w = 1` and learning rate 0.1. The loss is `(w*x - t)^2` and its derivative is `2 * (w*x - t) * x`.

```python
w, x, t, lr = 1.0, 2.0, 10.0, 0.1
for step in range(3):
    y = w * x
    grad = 2 * (y - t) * x
    w -= lr * grad
    print(step, round((y - t) ** 2, 2), round(grad, 2), round(w, 2))
# 0 64.0 -32.0 4.2 / 1 2.56 -6.4 4.84 / 2 0.1 -1.28 4.97
```

The loss falls from 64 to 0.1 and `w` approaches the correct value of 5.

## Backpropagation: the chain rule at scale

A real network has millions of weights arranged in layers, so we need the gradient for each one efficiently. Backpropagation does this in two passes:

1. **Forward pass:** compute every layer's output and the final loss, remembering intermediate values.
2. **Backward pass:** starting at the loss, apply the chain rule layer by layer. Each layer receives "how much the loss changes if my output changes" and turns it into gradients for its own weights and for its inputs, which it passes back.

### Worked example with two weights

Network: `h = relu(w1 * x)`, `y = w2 * h`, loss `L = (y - t)^2`, with `x = 1.5`, `w1 = 2`, `w2 = -1`, `t = 1`.

```text
Forward:  h = relu(3) = 3      y = -3      L = (-3 - 1)^2 = 16
Backward: dL/dy  = 2 * (y - t)            = -8
          dL/dw2 = dL/dy * h  = -8 * 3     = -24
          dL/dh  = dL/dy * w2 = -8 * -1    = 8
          dL/dw1 = dL/dh * x  = 8 * 1.5    = 12   (ReLU slope is 1 since 3 > 0)
```

Each gradient reuses the one computed just after it, which is why backpropagation is cheap. PyTorch's autograd records the forward pass and performs exactly these steps when you call `backward()`.

```python
import torch
x, t = torch.tensor(1.5), torch.tensor(1.0)
w1, w2 = torch.tensor(2.0, requires_grad=True), torch.tensor(-1.0, requires_grad=True)
loss = (w2 * torch.relu(w1 * x) - t) ** 2
loss.backward()
print(w1.grad, w2.grad)  # tensor(12.) tensor(-24.)
```

## Common mistakes

- A learning rate that is too high, giving a loss that jumps around or becomes `nan`.
- Forgetting to reset gradients between steps in PyTorch; they accumulate by default.

## Practice

Rerun the one-weight example with a learning rate of 0.3 and describe what happens.

**Solution**

```python
w = 1.0
for step in range(3):
    w -= 0.3 * 2 * (w * 2.0 - 10.0) * 2.0
    print(round(w, 2))  # 10.6, -2.84, 15.98 - each step overshoots further, so it diverges
```

## Key takeaways

- The loss measures error; gradient descent steps each weight against its gradient.
- The learning rate controls step size and is one of the most important settings.
- Backpropagation applies the chain rule backwards through the layers, reusing intermediate results.
- PyTorch autograd computes the same gradients automatically when you call `backward()`.
