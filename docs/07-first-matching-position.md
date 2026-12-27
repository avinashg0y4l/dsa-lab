# Searching

## First matching position

In a sorted range, lower_bound locates the first element at least as large as the target. Check equality before claiming a match.

### Dry run

Both indices 1 and 2 hold 5. The leftmost answer is 1.

### Complexity

Time O(log n) · Extra space O(1)

### Exercise

Try a target larger than every value and check for end().

[Example](../examples/07-first-matching-position.cpp) · [Expected output](../tests/07-first-matching-position.txt)
