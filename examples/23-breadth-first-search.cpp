#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
  vector<vector<int>> g{{1, 2}, {3}, {3}, {}};
  vector<int> d(4, -1);
  queue<int> q;
  q.push(0);
  d[0] = 0;
  while (!q.empty()) {
    int u = q.front();
    q.pop();
    for (int v : g[u])
      if (d[v] < 0) {
        d[v] = d[u] + 1;
        q.push(v);
      }
  }
  cout << d[3];
  return 0;
}
