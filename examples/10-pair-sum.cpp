#include <iostream>
using namespace std;

int main() {
  int a[] = {1, 2, 7, 9};
  int l = 0, r = 3;
  while (l < r) {
    int sum = a[l] + a[r];
    if (sum == 9) {
      cout << a[l] << " " << a[r];
      break;
    }
    if (sum < 9)
      ++l;
    else
      --r;
  }
  return 0;
}
