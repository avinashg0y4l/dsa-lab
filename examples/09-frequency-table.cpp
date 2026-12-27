#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
  unordered_map<char, int> count;
  for (char c : string("banana"))
    ++count[c];
  cout << count['a'];
  return 0;
}
