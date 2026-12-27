# Dynamic programming

## Count stair climbs

The last jump covers one or two stairs. Add the counts for those two earlier positions. Only the latest two counts are needed.

### Dry run

With one way to stand at zero and one way to reach step one, the next counts are 2, 3 and 5.

### Complexity

Time O(n) · Extra space O(1)

### Exercise

Compute the count for six stairs.

[Example](../examples/24-count-stair-climbs.cpp) · [Expected output](../tests/24-count-stair-climbs.txt)
