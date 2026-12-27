# Binary trees

## Inorder traversal

Visit the left subtree, the node and then the right subtree. An empty subtree returns immediately. Stack use depends on height h.

### Dry run

The root 4 has children 7 and 2. Visiting the left child first gives 7, 4, 2.

### Complexity

Time O(n) · Extra space O(h)

### Exercise

Move the print statement to obtain preorder.

[Example](../examples/18-inorder-traversal.cpp) · [Expected output](../tests/18-inorder-traversal.txt)
