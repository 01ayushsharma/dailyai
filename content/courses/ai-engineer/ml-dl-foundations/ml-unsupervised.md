Not every dataset comes with labels. In this lesson you will use k-means to discover groups in unlabelled data, choose the number of clusters with the elbow method, and use PCA to compress many features into a few that you can plot or feed to another model.

## Unsupervised learning

In unsupervised learning there is no target column. The algorithm looks for structure on its own. Two common tasks are:

- **Clustering:** grouping similar examples, such as segmenting customers by behaviour or grouping support tickets by topic.
- **Dimensionality reduction:** describing each example with fewer numbers while keeping as much information as possible, for visualisation, compression or speeding up later models.

Because there are no labels, there is no single "accuracy". You judge results by whether the groups or components are useful and interpretable.

## k-means clustering

k-means splits the data into k clusters, each represented by its centre (centroid). It repeats two steps until nothing changes:

1. Assign each point to the nearest centroid.
2. Move each centroid to the mean of the points assigned to it.

The algorithm minimises **inertia**, the sum of squared distances from points to their centroid. Because it uses distances, scale the features first. The iris dataset has four flower measurements; we hide the species labels and let k-means find groups.

```python
from sklearn.cluster import KMeans
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler

X, species = load_iris(return_X_y=True)
Xs = StandardScaler().fit_transform(X)
for k in range(1, 6):
    print(k, round(KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs).inertia_, 1))
# 1 600.0 / 2 222.4 / 3 139.8 / 4 114.1 / 5 90.8
```

### Choosing k

Inertia always falls as k grows, so you cannot simply minimise it. The **elbow method** plots inertia against k and picks the point where improvement slows sharply. Here the big drop ends at 2 or 3, which matches the real structure: one clearly separate species and two that overlap. Domain knowledge should guide the final choice, and the silhouette score offers a second opinion.

k-means assumes roughly round clusters of similar size. For irregular shapes, density-based methods such as DBSCAN are a better fit.

## PCA: principal component analysis

PCA finds new axes, called principal components, that point in the directions of greatest variance. The first component captures the most variation, the second the most of what remains, and so on. Keeping the first few gives a compact summary of the data.

```python
from sklearn.decomposition import PCA

pca = PCA(n_components=2).fit(Xs)
print(pca.explained_variance_ratio_.round(3))  # [0.73  0.229]
X2 = pca.transform(Xs)                         # shape (150, 2), ready to plot
```

Two components keep about 96% of the variance in iris, so a 2D scatter plot of `X2` shows the clusters faithfully. You can also pass a fraction, such as `PCA(n_components=0.95)`, to keep just enough components for 95% of the variance.

| Technique | Goal | Output |
|---|---|---|
| k-means | Group similar rows | A cluster label per row |
| PCA | Compress columns | Fewer, uncorrelated features per row |

## Common mistakes

- Running k-means or PCA on unscaled features, so whichever feature has the largest units dominates.
- Treating cluster numbers as meaningful. Cluster 0 is just a name; inspect the members to describe it.
- Assuming PCA components are easy to interpret. Each is a blend of all original features.

## Practice

Fit k-means with k=3 on `Xs` and count how many flowers land in each cluster.

**Solution**

```python
import numpy as np

print(np.bincount(KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(Xs)))  # [53 50 47]
```

## Key takeaways

- Unsupervised learning finds structure without labels: clustering groups rows, dimensionality reduction compresses columns.
- k-means alternates assigning points and moving centroids; scale features first.
- Use the elbow method and domain knowledge to choose k.
- PCA keeps the directions of greatest variance, useful for plotting and compression.
