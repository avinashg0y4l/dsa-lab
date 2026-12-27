#include <iostream>
using namespace std;

int main() {
  int a[] = {4, 1, 3};
  for (int i = 1; i < 3; ++i) {
    int key = a[i], j = i;
    while (j && a[j - 1] > key) {
      a[j] = a[j - 1];
      --j;
    }
    a[j] = key;
  }
  for (int x : a)
    cout << x;
  return 0;
}
