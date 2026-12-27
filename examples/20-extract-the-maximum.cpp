#include <iostream>
#include <queue>
using namespace std;

int main() {
  priority_queue<int> q;
  for (int x : {6, 9, 4})
    q.push(x);
  q.pop();
  cout << q.top();
  return 0;
}
