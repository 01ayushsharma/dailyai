Different kinds of data have different structure, and the main deep learning architectures exist to exploit that structure. In this lesson you will learn the core idea behind CNNs, RNNs, transformers and graph neural networks, and recognise which one fits a given problem.

## Why architecture matters

A plain fully connected network treats every input as unrelated to every other. That wastes data and parameters when the input has structure: nearby pixels belong together, words come in order, molecules are made of connected atoms. Each architecture builds one such assumption into the network.

## Convolutional neural networks (CNNs)

A CNN slides small learnable filters, such as 3x3 grids of weights, across an image. Each filter detects one local pattern, an edge or a texture, wherever it appears. Two ideas make this efficient:

- **Local connections:** each output looks only at a small patch.
- **Weight sharing:** the same filter is reused across the whole image, so a cat's ear is recognised in any position.

Pooling layers shrink the image between convolution blocks, and stacking blocks lets later layers combine edges into shapes and objects. CNNs power image classification, medical imaging, object detection and quality inspection.

## Recurrent neural networks (RNNs)

An RNN reads a sequence one step at a time and carries a **hidden state**, a running summary of what it has seen so far. The same weights are applied at every step. Plain RNNs struggle to remember things from many steps back because gradients shrink as they flow backwards. **LSTMs** and **GRUs** add gates that decide what to keep and what to forget, which helps. RNNs were the standard for text, speech and time series, and remain useful for small streaming problems, but transformers have replaced them in most language work because RNNs cannot be parallelised across time steps.

## Transformers and attention

A transformer processes all positions of a sequence at once. Its key operation is **self-attention**: each token builds a query, compares it with every other token's key, and uses the resulting weights to take a weighted average of their values. In "the bank of the river", the token "bank" can attend strongly to "river" and so represent the right meaning.

```python
import torch

torch.manual_seed(0)
x = torch.randn(3, 4)                       # 3 tokens, 4-dimensional embeddings
q, k, v = x, x, x                           # real models use learned projections
weights = torch.softmax(q @ k.T / 4 ** 0.5, dim=-1)
print(weights.round(decimals=2))            # each row sums to 1
out = weights @ v                           # new representation, shape (3, 4)
```

Real transformers use learned query, key and value projections, several attention heads in parallel, positional information and feed-forward layers. Because attention is matrix multiplication, it runs efficiently on GPUs, which is why transformers scale to large language models. They are now used for text, code, images (vision transformers), audio and more.

## Graph neural networks (GNNs)

Some data is a graph: users and friendships, atoms and bonds, roads and junctions. A GNN updates each node by **message passing**: each node gathers its neighbours' feature vectors, aggregates them (for example by averaging) and combines the result with its own features through a learned layer. After several rounds, each node's representation reflects its wider neighbourhood. GNNs are used for drug discovery, fraud detection in transaction networks, recommendations and traffic forecasting.

## Choosing an architecture

| Data | Structure exploited | Go-to architecture | Example use |
|---|---|---|---|
| Images, video frames | Nearby pixels relate | CNN or vision transformer | Defect detection |
| Short sequences, streams | Order over time | RNN, LSTM, GRU | Sensor anomaly detection |
| Text, code, long sequences | Any token can relate to any other | Transformer | Chatbots, translation |
| Networks, molecules | Explicit connections | GNN | Fraud rings, molecule properties |

**Interview tip:** explain an architecture by naming the assumption it builds in, such as "CNNs assume local patterns matter and can appear anywhere". It shows understanding rather than memorised names.

## Practice

Modify the attention example so token 0 cannot attend to itself by setting its own score to minus infinity before the softmax, and confirm the first row's first weight is 0.

**Solution**

```python
scores = q @ k.T / 4 ** 0.5
scores[0, 0] = float("-inf")
print(torch.softmax(scores, dim=-1)[0])  # first value is 0., the rest sum to 1
```

## Key takeaways

- Each architecture encodes an assumption about the data's structure.
- CNNs use shared local filters for images; RNNs carry a hidden state through sequences.
- Transformers use self-attention so every token can weigh every other, and they parallelise well.
- GNNs pass messages between connected nodes to learn from graph-structured data.
