PyTorch training code follows the same shape for almost every model, from a tiny classifier to a large language model. In this lesson you will build that shape end to end: wrap data in a Dataset and DataLoader, define a model, pick a loss and optimiser, write the training loop and evaluate the result.

## The five building blocks

| Block | PyTorch tool | Job |
|---|---|---|
| Data | `Dataset`, `DataLoader` | Serve shuffled mini-batches of tensors |
| Model | `nn.Module`, `nn.Sequential` | Map inputs to outputs with learnable weights |
| Loss | `nn.BCEWithLogitsLoss`, `nn.CrossEntropyLoss`, `nn.MSELoss` | Measure error |
| Optimiser | `torch.optim.Adam`, `SGD` | Update weights from gradients |
| Loop | plain Python | Repeat forward, backward, step |

A `Dataset` only needs `__len__` and `__getitem__`. For data already in arrays, `TensorDataset` does this for you. The `DataLoader` batches and shuffles it.

## A complete example

We classify tumours in the breast cancer dataset with a small network: 30 inputs, one hidden layer of 16 ReLU units and one output logit.

```python
import torch
from torch import nn
from torch.utils.data import TensorDataset, DataLoader
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
torch.manual_seed(0)
X, y = load_breast_cancer(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
scaler = StandardScaler().fit(X_tr)
t = lambda a: torch.tensor(a, dtype=torch.float32)
train_dl = DataLoader(TensorDataset(t(scaler.transform(X_tr)), t(y_tr)), batch_size=32, shuffle=True)
model = nn.Sequential(nn.Linear(30, 16), nn.ReLU(), nn.Linear(16, 1))
loss_fn = nn.BCEWithLogitsLoss()
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
for epoch in range(20):
    model.train()
    for xb, yb in train_dl:
        loss = loss_fn(model(xb).squeeze(1), yb)
        opt.zero_grad()
        loss.backward()
        opt.step()

model.eval()
with torch.no_grad():
    preds = (model(t(scaler.transform(X_te))).squeeze(1) > 0).float()
print((preds == t(y_te)).float().mean().item())  # about 0.96
```

## Reading the training loop

Each mini-batch goes through four steps, and their order matters:

1. **Forward:** `model(xb)` produces logits and `loss_fn` compares them with the labels.
2. **Zero gradients:** `opt.zero_grad()` clears gradients from the previous batch, because PyTorch accumulates them.
3. **Backward:** `loss.backward()` runs backpropagation and fills each parameter's `.grad`.
4. **Step:** `opt.step()` updates every weight using its gradient.

One full pass over the training data is an **epoch**. `BCEWithLogitsLoss` applies the sigmoid internally, which is more numerically stable than adding a sigmoid layer, so a logit above 0 means a probability above 0.5.

## Evaluation mode

`model.eval()` switches layers such as dropout and batch normalisation to inference behaviour, and `torch.no_grad()` stops PyTorch recording operations, saving memory and time. Always evaluate on the held-out test set. In a longer project you would also track validation loss each epoch and stop when it stops improving, which is called early stopping.

## Common mistakes

- Forgetting `opt.zero_grad()`, so gradients from earlier batches pile up.
- Adding a sigmoid before `BCEWithLogitsLoss`, or softmax before `CrossEntropyLoss`; both losses expect raw logits.
- Shape mismatches such as `(32, 1)` predictions against `(32,)` labels, fixed here with `squeeze(1)`.

## Practice

Change the model to have two hidden layers of 16 units and retrain.

**Solution**

```python
model = nn.Sequential(nn.Linear(30, 16), nn.ReLU(), nn.Linear(16, 16), nn.ReLU(), nn.Linear(16, 1))
opt = torch.optim.Adam(model.parameters(), lr=1e-3)  # then rerun the loop and evaluation
```

## Key takeaways

- Dataset and DataLoader serve shuffled mini-batches; the model, loss and optimiser do the learning.
- The loop is forward, zero gradients, backward, step - in that order.
- Use loss functions that take raw logits and avoid adding the final activation twice.
- Switch to `model.eval()` and `torch.no_grad()` for evaluation on held-out data.
