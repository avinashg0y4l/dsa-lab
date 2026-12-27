# Advanced data structures

## Fenwick prefix query

A one-based Fenwick tree stores sums of blocks. Subtract the lowest set bit to jump past the block just counted.

### Dry run

For [2,3,4,1] the stored blocks are 2,5,4,10. Querying position 3 adds 4 and 5.

### Complexity

Time O(log n) · Extra space O(1)

### Exercise

Query the first four positions using the same tree.

[Example](../examples/26-fenwick-prefix-query.cpp) · [Expected output](../tests/26-fenwick-prefix-query.txt)
