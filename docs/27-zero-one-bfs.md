# Advanced graph algorithms

## Zero-one BFS

When edge costs are zero or one, a deque can process cheaper paths first. Push improvements of cost zero to the front and cost one to the back.

### Dry run

The direct edge from 0 to 1 costs one. Passing through 2 gives two free edges, reducing the answer to zero.

### Complexity

Time O(V + E) · Extra space O(V + E)

### Exercise

Change the edge from 2 to 1 to cost one.

[Example](../examples/27-zero-one-bfs.cpp) · [Expected output](../tests/27-zero-one-bfs.txt)
