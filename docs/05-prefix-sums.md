# Arrays

## Prefix sums

Store the sum of the first i values at index i. Subtraction then answers a range sum in constant time. The right endpoint is excluded.

### Dry run

For [3,5,2,7] the prefix sums are [0,3,8,10,17]. The range [1,3) sums to 10 minus 3.

### Complexity

Time O(n) · Extra space O(n)

### Exercise

Find the sum of the last two elements.

[Example](../examples/05-prefix-sums.cpp) · [Expected output](../tests/05-prefix-sums.txt)
