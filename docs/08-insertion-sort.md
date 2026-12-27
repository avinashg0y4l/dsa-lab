# Sorting

## Insertion sort

Keep a sorted prefix. Shift larger values right until the next key fits. Equal values keep their original order.

### Dry run

Inserting 1 before 4 gives [1,4,3]. Inserting 3 between them gives [1,3,4].

### Complexity

Time O(n²) · Extra space O(1)

### Exercise

Count shifts for an already sorted array.

[Example](../examples/08-insertion-sort.cpp) · [Expected output](../tests/08-insertion-sort.txt)
