#include <iostream>
#include <set>
using namespace std;

int main() {
  set<int> keys{4, 2, 4};
  cout << *keys.begin();
  return 0;
}
