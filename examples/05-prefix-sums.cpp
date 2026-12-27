#include <iostream>
#include <vector>
using namespace std;

int main() {
  vector<int> a{3, 5, 2, 7}, p(5);
  for (int i = 0; i < 4; ++i)
    p[i + 1] = p[i] + a[i];
  cout << p[3] - p[1];
  return 0;
}
