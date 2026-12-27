# Data structure design

## Minimum stack

Store each value alongside the smallest value seen up to that depth. A pop restores the previous minimum without scanning.

### Dry run

Push 5, 2 and 4. Removing 4 leaves the minimum at 2. Removing 2 would restore 5.

### Complexity

Time O(1) · Extra space O(n)

### Exercise

Add an empty check before reading the minimum.

[Example](../examples/30-minimum-stack.cpp) · [Expected output](../tests/30-minimum-stack.txt)
