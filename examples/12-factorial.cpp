#include <iostream>
using namespace std;
int fact(int n) { return n ? n * fact(n - 1) : 1; }
int main() {
  cout << fact(4);
  return 0;
}
