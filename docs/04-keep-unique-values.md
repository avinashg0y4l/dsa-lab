# C++ STL

## Keep unique values

A set stores each key once and iterates in ascending order by default. Inserting a duplicate leaves the size unchanged.

### Dry run

Adding 4, 2 and 4 leaves the keys 2 and 4. begin points to 2.

### Complexity

Time O(n log n) · Extra space O(n)

### Exercise

Print the number of unique keys instead.

[Example](../examples/04-keep-unique-values.cpp) · [Expected output](../tests/04-keep-unique-values.txt)
