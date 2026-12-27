#include <iostream>
using namespace std;

int main() {
  int tree[] = {0, 2, 5, 4, 10};
  int sum = 0;
  for (int i = 3; i > 0; i -= i & -i)
    sum += tree[i];
  cout << sum;
  return 0;
}
