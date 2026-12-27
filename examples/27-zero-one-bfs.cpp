#include <deque>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
  vector<vector<pair<int, int>>> g{{{1, 1}, {2, 0}}, {}, {{1, 0}}};
  deque<int> q{0};
  int d[] = {0, 99, 99};
  while (!q.empty()) {
    int u = q.front();
    q.pop_front();
    for (auto [v, w] : g[u])
      if (d[v] > d[u] + w) {
        d[v] = d[u] + w;
        if (w)
          q.push_back(v);
        else
          q.push_front(v);
      }
  }
  cout << d[1];
  return 0;
}
