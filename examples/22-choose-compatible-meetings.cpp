#include <iostream>
using namespace std;

int main() {
  int a[][2] = {{1, 3}, {2, 5}, {3, 6}};
  int end = 0, count = 0;
  for (auto &m : a)
    if (m[0] >= end) {
      end = m[1];
      ++count;
    }
  cout << count;
  return 0;
}
