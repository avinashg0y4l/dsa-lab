# Tries

## Follow a prefix

A trie shares one path among words with the same prefix. Each edge consumes one character. A terminal flag distinguishes a full word from a prefix.

### Dry run

Inserting cat creates three edges. The path for ca exists but its last node is not terminal.

### Complexity

Time O(L) · Extra space O(L)

### Exercise

Mark ca as a complete word as well. L is the word length.

[Example](../examples/21-follow-a-prefix.cpp) · [Expected output](../tests/21-follow-a-prefix.txt)
