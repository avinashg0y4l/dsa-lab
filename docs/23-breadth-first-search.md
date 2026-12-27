# Graphs

## Breadth-first search

A queue visits vertices in order of distance from the source. Mark a vertex when enqueuing it so two parents cannot add it twice.

### Dry run

From 0 discover 1 and 2 at distance one. Both lead to 3, which receives distance two once.

### Complexity

Time O(V + E) · Extra space O(V)

### Exercise

Remove both edges to 3. What does -1 mean?

[Example](../examples/23-breadth-first-search.cpp) · [Expected output](../tests/23-breadth-first-search.txt)
