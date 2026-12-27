#include <iostream>
using namespace std;

int main() {
  unsigned x = 12, count = 0;
  while (x) {
    x &= x - 1;
    ++count;
  }
  cout << count;
  return 0;
}
