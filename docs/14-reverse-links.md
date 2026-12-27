# Linked lists

## Reverse links

Each node stores a pointer to its successor. Save that successor before pointing the current node back to the previous one.

### Dry run

For 1 followed by 2, node 1 first points to null. Node 2 then points to 1 and becomes the head.

### Complexity

Time O(n) · Extra space O(1)

### Exercise

Trace a list containing only one node.

[Example](../examples/14-reverse-links.cpp) · [Expected output](../tests/14-reverse-links.txt)
