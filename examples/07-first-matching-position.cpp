#include <algorithm>
#include <iostream>
using namespace std;

int main() {
  int a[] = {2, 5, 5, 9};
  cout << lower_bound(a, a + 4, 5) - a;
  return 0;
}
