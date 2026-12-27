# Binary search trees

## Search by key

Keys smaller than a node lie to its left and larger keys lie to its right. Each comparison descends one level. Height h can reach n.

### Dry run

Search for 6 at root 4. Since 6 is larger, visit the right child and find the key.

### Complexity

Time O(h) · Extra space O(1)

### Exercise

Try an absent key.

[Example](../examples/19-search-by-key.cpp) · [Expected output](../tests/19-search-by-key.txt)
