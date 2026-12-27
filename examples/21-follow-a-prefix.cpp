#include <iostream>
#include <map>
#include <string>
using namespace std;
struct Node {
  map<char, Node> edges;
  bool end = false;
};
int main() {
  Node root;
  Node *p = &root;
  for (char c : string("cat"))
    p = &p->edges[c];
  p->end = true;
  cout << root.edges.at('c').edges.at('a').end;
  return 0;
}
