# Bit manipulation

## Count set bits

For an unsigned integer, combining x with x minus one using bitwise AND clears its lowest set bit. The number of iterations equals the number k of ones.

### Dry run

The bits of 12 change from 1100 to 1000 to 0000 in two steps.

### Complexity

Time O(k) · Extra space O(1)

### Exercise

Try 0 and a power of two.

[Example](../examples/17-count-set-bits.cpp) · [Expected output](../tests/17-count-set-bits.txt)
