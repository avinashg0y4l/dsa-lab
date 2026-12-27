# Greedy algorithms

## Choose compatible meetings

Process meetings sorted by end time. Accept the first one that starts at or after the previous finish. Finishing early leaves the most time for later choices.

### Dry run

Accept [1,3), skip [2,5) and accept [3,6). Endpoints may touch.

### Complexity

Time O(n) · Extra space O(1)

### Exercise

Sort unsorted meetings by finish time before scanning.

[Example](../examples/22-choose-compatible-meetings.cpp) · [Expected output](../tests/22-choose-compatible-meetings.txt)
