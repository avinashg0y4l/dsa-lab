#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
  vector<int> a{90, 10, 90}, b = a;
  sort(b.begin(), b.end());
  b.erase(unique(b.begin(), b.end()), b.end());
  for (int x : a)
    cout << lower_bound(b.begin(), b.end(), x) - b.begin();
  return 0;
}
