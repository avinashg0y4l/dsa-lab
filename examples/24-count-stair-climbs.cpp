#include <iostream>
using namespace std;

int main() {
  int a = 1, b = 1;
  for (int i = 2; i <= 4; ++i) {
    int next = a + b;
    a = b;
    b = next;
  }
  cout << b;
  return 0;
}
