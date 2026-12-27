#include <algorithm>
#include <iostream>
#include <stack>
#include <utility>
using namespace std;

int main() {
  stack<pair<int, int>> s;
  for (int x : {5, 2, 4})
    s.push({x, s.empty() ? x : min(x, s.top().second)});
  s.pop();
  cout << s.top().second;
  return 0;
}
