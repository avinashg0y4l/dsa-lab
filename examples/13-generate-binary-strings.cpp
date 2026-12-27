#include <iostream>
#include <string>
using namespace std;
void visit(string &s) {
  if (s.size() == 2) {
    cout << s << " ";
    return;
  }
  for (char c : string("01")) {
    s.push_back(c);
    visit(s);
    s.pop_back();
  }
}
int main() {
  string s;
  visit(s);
  return 0;
}
