#include <iostream>
using namespace std;
struct Node {
  int v;
  Node *l, *r;
};
void walk(Node *p) {
  if (!p)
    return;
  walk(p->l);
  cout << p->v;
  walk(p->r);
}
int main() {
  Node l{7}, r{2}, root{4, &l, &r};
  walk(&root);
  return 0;
}
