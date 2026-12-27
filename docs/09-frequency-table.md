# Hashing

## Frequency table

Use a hash table when you need repeated lookups by key. A new integer counter starts at zero. The time bound assumes average hash performance.

### Dry run

Each a in banana increments the same counter. It reaches 3.

### Complexity

Time O(n) · Extra space O(k)

### Exercise

Find how often n appears. Here k counts distinct characters.

[Example](../examples/09-frequency-table.cpp) · [Expected output](../tests/09-frequency-table.txt)
