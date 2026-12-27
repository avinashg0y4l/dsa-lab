#include <iostream>
using namespace std;
struct Point {
  long long x, y;
};
int main() {
  Point a{0, 0}, b{3, 0}, c{1, 2};
  cout << (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  return 0;
}
