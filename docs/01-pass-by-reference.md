# C++ basics

## Pass by reference

A reference gives a function access to the caller's variable. Use it when the change should survive the call.

### Dry run

The parameter aliases x, so adding one changes 4 to 5.

### Complexity

Time O(1) · Extra space O(1)

### Exercise

Remove the ampersand. Which value is printed?

[Example](../examples/01-pass-by-reference.cpp) · [Expected output](../tests/01-pass-by-reference.txt)
