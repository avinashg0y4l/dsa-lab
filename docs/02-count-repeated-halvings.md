# Time and space complexity

## Count repeated halvings

Measure how many times an integer can be divided by two before it reaches one. Each division discards a binary digit.

### Dry run

16 becomes 8, 4, 2 and finally 1. Doubling the input adds one step.

### Complexity

Time O(log n) · Extra space O(1)

### Exercise

Compare the counts for 15 and 16.

[Example](../examples/02-count-repeated-halvings.cpp) · [Expected output](../tests/02-count-repeated-halvings.txt)
