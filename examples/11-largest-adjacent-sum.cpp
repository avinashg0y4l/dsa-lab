#include <algorithm>
#include <iostream>
using namespace std;

int main() {
  int a[] = {4, 1, 7, 2};
  int s = a[0] + a[1], best = s;
  for (int i = 2; i < 4; ++i) {
    s += a[i] - a[i - 2];
    best = max(best, s);
  }
  cout << best;
  return 0;
}
