# Sliding window

## Largest adjacent sum

Keep a running sum for a window of two values. Subtract the departing value and add the incoming one.

### Dry run

The sums for [4,1,7,2] are 5, 8 and 9. Start with the first sum so negative inputs work too.

### Complexity

Time O(n) · Extra space O(1)

### Exercise

Extend the window to three values.

[Example](../examples/11-largest-adjacent-sum.cpp) · [Expected output](../tests/11-largest-adjacent-sum.txt)
