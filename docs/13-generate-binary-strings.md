# Backtracking

## Generate binary strings

At each position choose 0 or 1. Remove the last choice after each recursive call so the next branch starts with the same prefix.

### Dry run

Prefix 0 produces 00 and 01. Prefix 1 produces 10 and 11. Printing each result costs n characters.

### Complexity

Time O(n × 2ⁿ) · Extra space O(n)

### Exercise

Skip branches containing adjacent ones.

[Example](../examples/13-generate-binary-strings.cpp) · [Expected output](../tests/13-generate-binary-strings.txt)
