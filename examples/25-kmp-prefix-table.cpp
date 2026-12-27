#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
  string s = "abab";
  vector<int> p(s.size());
  for (int i = 1; i < int(s.size()); ++i) {
    int j = p[i - 1];
    while (j && s[i] != s[j])
      j = p[j - 1];
    if (s[i] == s[j])
      ++j;
    p[i] = j;
  }
  cout << p.back();
  return 0;
}
