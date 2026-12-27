# Computational geometry

## Orientation of points

The signed cross product of AB and AC identifies a left turn, a right turn or a straight line. Use Cartesian coordinates with y increasing upward.

### Dry run

From (0,0) to (3,0) to (1,2), the product is 6. The positive sign means a left turn.

### Complexity

Time O(1) · Extra space O(1)

### Exercise

Swap B and C and compare the signs.

[Example](../examples/28-orientation-of-points.cpp) · [Expected output](../tests/28-orientation-of-points.txt)
