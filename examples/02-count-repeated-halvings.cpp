#include <iostream>
using namespace std;

int main() {
  int steps = 0;
  for (int n = 16; n > 1; n /= 2)
    ++steps;
  cout << steps;
  return 0;
}
