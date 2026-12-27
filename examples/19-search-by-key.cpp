#include <iostream>
using namespace std;
struct Node {
  int v;
  Node *l, *r;
};
int main() {
  Node l{2}, r{6}, root{4, &l, &r};
  Node *p = &root;
  while (p && p->v != 6)
    p = 6 < p->v ? p->l : p->r;
  cout << (p ? "found" : "absent");
  return 0;
}
