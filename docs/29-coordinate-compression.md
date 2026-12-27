# Advanced algorithmic techniques

## Coordinate compression

Sort the distinct values and replace each original value with its zero-based rank. This preserves order but changes distances.

### Dry run

The sorted keys are 10 and 90. The sequence 90,10,90 maps to 1,0,1.

### Complexity

Time O(n log n) · Extra space O(n)

### Exercise

Include a negative key and recompute the ranks.

[Example](../examples/29-coordinate-compression.cpp) · [Expected output](../tests/29-coordinate-compression.txt)
