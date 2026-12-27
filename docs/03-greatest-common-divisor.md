# Mathematics for DSA

## Greatest common divisor

A common divisor of a and b also divides the remainder of a divided by b. Replace the pair until the remainder is zero.

### Dry run

The pairs are (48,18), (18,12), (12,6), (6,0). The last nonzero divisor is 6.

### Complexity

Time O(log min(a,b)) · Extra space O(1)

### Exercise

Try two positive numbers with no common factor except 1.

[Example](../examples/03-greatest-common-divisor.cpp) · [Expected output](../tests/03-greatest-common-divisor.txt)
