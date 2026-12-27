#include <iostream>
using namespace std;
struct Node {
  int value;
  Node *next;
};
int main() {
  Node b{2, nullptr}, a{1, &b};
  Node *p = &a, *prev = nullptr;
  while (p) {
    Node *next = p->next;
    p->next = prev;
    prev = p;
    p = next;
  }
  cout << prev->value << prev->next->value;
  return 0;
}
