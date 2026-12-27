const phases=[
'C++ basics|Time and space complexity|Mathematics for DSA|C++ STL',
'Arrays|Strings|Searching|Sorting|Hashing|Two pointers|Sliding window',
'Recursion|Backtracking|Linked lists|Stacks|Queues|Bit manipulation',
'Binary trees|Binary search trees|Heaps and priority queues|Tries',
'Greedy algorithms|Graphs|Dynamic programming',
'Advanced strings|Advanced data structures|Advanced graphs|Computational geometry|Advanced algorithmic techniques|Data structure design']
const tasks=[
['Arrays','Largest element in an array','Print the largest integer without sorting or using max_element(). Use one pass and constant extra space.','45 is greater than every other value.','Start with the first element. Zero would fail for an all-negative array.','5/10 25 8 45 12','45','3/-8 -3 -12','-3','1/0','0'],
['Arrays','Reverse an array','Reverse the elements in place and print them separated by spaces. Do not allocate a second array.','The middle value 9 stays in place.','Swap the two ends and move inward.','5/2 5 9 4 7','7 4 9 5 2','2/-1 0','0 -1','1/8','8'],
['Arrays','Second largest distinct value','Print the greatest value strictly below the maximum. Print NONE if it does not exist.','Both copies of 7 count as one value.','Track two different values.','5/7 4 7 2 4','4','2/4 4','NONE','3/-2 -3 -4','-3'],
['Strings','Palindrome test','Print YES if the word reads the same in both directions. Otherwise print NO.','Reversing level gives level.','Compare matching positions from the ends.','level','YES','note','NO','noon','YES'],
['Arrays','Move zeros to the end','Print the array with all zeros at the end. Preserve the order of the nonzero values.','3, -2 and 1 stay in order.','Keep a write index for nonzero values.','6/0 3 0 -2 1 0','3 -2 1 0 0 0','2/0 0','0 0','2/2 1','2 1'],
['Arrays','Remove duplicates','Given a sorted array, print each distinct number once in ascending order.','Repeated copies of 1 and 4 are omitted.','Compare each value with its predecessor.','7/1 1 2 4 4 4 9','1 2 4 9','2/3 3','3','2/-1 0','-1 0'],
['Searching','Binary search','Use binary search on a strictly increasing array. Print the zero-based index of the target or -1 if absent.','11 is fourth, so its index is 3.','Discard half of the remaining range after each comparison.','5/2 5 8 11 16/11','3','2/2 7/4','-1','1/4/4','0'],
['Arrays','Missing number','Exactly one integer from 1 through N is absent. Print that integer.','Only 4 is missing.','Use long long for the sum from 1 to N.','5/3 1 5 2','4','2/2','1','3/1 2','3'],
['Hashing','Count frequencies','Print each distinct value and its frequency on one line per value, in order of first appearance.','4 occurs three times and appears first.','Store counts and a separate list of first appearances.','6/4 2 4 7 2 4','4 3/2 2/7 1','1/5','5 1','3/0 -1 0','0 2/-1 1'],
['Linked lists','Reverse a singly linked list','Build a singly linked list in input order. Reverse its links and print the values from the new head.','40 becomes the head and 10 becomes the tail.','Save the next pointer before reversing each link.','4/10 20 30 40','40 30 20 10','1/7','7','2/-1 3','3 -1']]
