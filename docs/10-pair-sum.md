# Two pointers

## Pair sum

On sorted input, move the left pointer when the sum is too small. Move the right pointer when it is too large. Each move eliminates one endpoint.

### Dry run

For target 9 the sums are 10, 8 and 9. The last pair is 2 and 7.

### Complexity

Time O(n) · Extra space O(1)

### Exercise

Handle a target with no matching pair.

[Example](../examples/10-pair-sum.cpp) · [Expected output](../tests/10-pair-sum.txt)
