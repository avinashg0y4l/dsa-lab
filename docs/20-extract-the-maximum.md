# Heaps and priority queues

## Extract the maximum

A default priority queue keeps its largest key on top. Removing the root restores heap order in logarithmic time.

### Dry run

After inserting 6, 9 and 4 the maximum is 9. Removing it exposes 6.

### Complexity

Time O(log n) · Extra space O(n)

### Exercise

Change the comparator to retrieve the minimum first.

[Example](../examples/20-extract-the-maximum.cpp) · [Expected output](../tests/20-extract-the-maximum.txt)
