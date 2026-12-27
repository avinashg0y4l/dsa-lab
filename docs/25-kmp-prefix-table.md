# Advanced string algorithms

## KMP prefix table

Each entry measures the longest proper prefix that also ends at this position. On a mismatch follow the shorter border recorded earlier.

### Dry run

For abab the table is 0, 0, 1, 2 because ab appears at both ends.

### Complexity

Time O(n) · Extra space O(n)

### Exercise

Build the table for ababa.

[Example](../examples/25-kmp-prefix-table.cpp) · [Expected output](../tests/25-kmp-prefix-table.txt)
