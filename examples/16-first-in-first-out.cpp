#include <iostream>
#include <queue>
using namespace std;

int main() {
  queue<int> q;
  q.push(3);
  q.push(8);
  q.pop();
  cout << q.front();
  return 0;
}
