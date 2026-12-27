# Recursion

## Factorial

A recursive call handles a smaller input. The base case returns one when n reaches zero. Each pending multiplication uses a stack frame.

### Dry run

For 4 the calls unwind through 1, 1, 2, 6 and 24.

### Complexity

Time O(n) · Extra space O(n)

### Exercise

Trace the base case for 0. Use small nonnegative inputs.

[Example](../examples/12-factorial.cpp) · [Expected output](../tests/12-factorial.txt)
