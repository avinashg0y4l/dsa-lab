#include <iostream>
using namespace std;
void bump(int &v) { ++v; }
int main() {
  int x = 4;
  bump(x);
  cout << x;
  return 0;
}
