const complexityTopics = [
  "Big O notation", "Omega and Theta notation", "Best, average and worst case",
  "Time complexity analysis", "Space complexity analysis", "Amortized analysis"
]
const complexityUnits = [
  {
    id:"big-o", topic:0, title:"What changes when the queue doubles?",
    hook:"Last year 100 students attended the fest. This year 10,000 might arrive. One volunteer checks every wristband twice and does three setup tasks. How much work should you plan for?",
    body:[
      "Call the number of students n. Count one check or setup task as one operation. This gives a cost model. The code counts the work in that model, not milliseconds. Real operations can take different amounts of time.",
      "Each of the two passes contributes n checks. Setup contributes 3. The exact count is T(n) = 2n + 3. For 10 students that is 23. For 20 students it is 43. Only the part that depends on n grows.",
      "Big O is an upper bound on growth. T(n) is O(g(n)) if some fixed positive c and threshold n₀ make T(n) ≤ c × g(n) for every n ≥ n₀. Here 2n + 3 ≤ 3n whenever n ≥ 3. That proves O(n).",
      "This also fits O(n²), a looser bound. Prefer the most informative bound you can justify. A single scan and 100 scans are both linear, but the constant can matter in a real queue."
    ],
    code:`#include <iostream>
int main() {
    int n = 10;
    int work = 3;
    for (int i = 0; i < n; ++i) ++work;
    for (int i = 0; i < n; ++i) ++work;
    std::cout << work;
}`,
    options:["13","23","100"],correct:1,
    why:"Three setup tasks plus two passes of ten give 3 + 10 + 10 = 23.",
    tryIt:"Set n to 2 and then 3. Which result first fits the bound 3n? Add another pass and find a new upper bound.",
    hindi:"n students ke liye do rounds mein 2n checks aur 3 fixed tasks hain. n kam se kam 3 ho to 3n ka budget kaafi hai. Big O growth ki upper limit batata hai."
  },
  {
    id:"bounds",topic:1,title:"How tight is your estimate?",
    hook:"The coordinator promises that 3n tasks will cover both rounds and setup for n ≥ 3. Can you also prove how much work is unavoidable?",
    body:[
      "Omega, written Ω, gives a lower bound. T(n) is Ω(g(n)) if T(n) ≥ c × g(n) for some c > 0 and every sufficiently large n. Two full rounds already cost 2n, even before setup.",
      "Theta, written Θ, requires matching upper and lower growth bounds. For n ≥ 3, we have 2n ≤ 2n + 3 ≤ 3n. Both outside expressions are constant multiples of n. This proves Θ(n).",
      "The program prints the lower bound, the actual count and the upper bound. Testing one input helps you understand the inequality. The proof is that 3 ≤ n for every n from 3 onward.",
      "A bound describes a chosen cost function. Big O does not mean worst case, and Ω does not mean best case. The next lesson defines three cost functions for the same search."
    ],
    code:`#include <iostream>
int main() {
    int n = 8;
    std::cout << 2*n << " " << 2*n+3 << " " << 3*n;
}`,
    options:["16 19 24","8 11 24","16 16 19"],correct:0,
    why:"At n = 8, the actual 19 tasks lie between 16 and 24.",
    tryIt:"Replace 2*n+3 with 2*n+50. Find the smallest n for which 3n works again. Does the tight growth class change?",
    hindi:"Ω neeche ki aur O upar ki seema hai. Jab ek hi growth function ke constant multiples dono taraf fit hote hain, use Θ likhte hain."
  },
  {
    id:"cases",topic:2,title:"Find one missing name",
    hook:"A volunteer checks an unsorted guest list from the top. A friend is first, another is last, and a third forgot to register. Do all three searches take the same effort?",
    body:[
      "The ordered boxes inside braces form an array. Index 0 holds the first ID. The loop counts each ID comparison. break stops the loop as soon as a match appears.",
      "For a nonempty list of n unique IDs, a first-position match costs 1 comparison, so the best case is Θ(1). A last-position match or an absent ID costs n comparisons, so the worst case is Θ(n).",
      "For the average, specify how requests are distributed. Suppose the ID is present and each position is equally likely. With four entries the mean is (1 + 2 + 3 + 4) / 4 = 2.5. In general the sum is n(n + 1)/2, giving (n + 1)/2 comparisons on average.",
      "If half the requests are missing and the other half are uniformly distributed hits, the expected count for four entries becomes 0.5 × 4 + 0.5 × 2.5 = 3.25. The algorithm stayed the same. The workload changed."
    ],
    code:`#include <iostream>
int main() {
    int ids[] = {21, 37, 42, 58};
    for (int target : {21, 58, 99}) {
        int checks = 0;
        for (int id : ids) {
            ++checks;
            if (id == target) break;
        }
        std::cout << checks << " ";
    }
}`,
    options:["1 4 0","0 3 4","1 4 4"],correct:2,
    why:"ID 21 is first. ID 58 is last. To prove 99 is absent we must also check all four entries.",
    tryIt:"Use the targets 21, 37, 42 and 58. Add the four counts and divide by four. What happens if 21 is requested every time?",
    hindi:"Same size ki list mein naam ki position badalne par checks badalte hain. Average ke liye batana padta hai ki kaun sa input kitni baar milta hai."
  },
  {
    id:"loops",topic:3,title:"Count pairs without double counting",
    hook:"Six teams play each other once. If A has already played B, there is no second match called B versus A. How many games do you schedule?",
    body:[
      "Choose the first team i. The second team j starts at i + 1. This skips the team itself and every pairing already scheduled in an earlier round.",
      "For six teams the inner loop runs 5, 4, 3, 2, 1 and 0 times. Add those lengths to get 15. For n teams the sum is n(n − 1)/2. Its leading term is n²/2, so the time is Θ(n²).",
      "Two consecutive scans cost n + n. Two independent full nested scans cost n × n. In this example the inner length changes, so summing the actual lengths gives the correct count.",
      "Loop nesting alone cannot establish a bound. If a second pointer only advances and never resets, its total number of moves across all rounds can be at most n."
    ],
    code:`#include <iostream>
int main() {
    int n = 6;
    long long games = 0;
    for (int i = 0; i < n; ++i) {
        for (int j = i + 1; j < n; ++j) {
            ++games;
        }
    }
    std::cout << games;
}`,
    options:["36","15","30"],correct:1,
    why:"There are 30 ordered pairs of different teams. Each game appears twice in that count, so we need 15.",
    tryIt:"Print i and j inside the inner loop for n = 4. Check that the six games contain neither repeats nor a team playing itself.",
    hindi:"Har team sirf apne baad wali teams se pair banati hai. Inner loop ki lengths jodo. Har baar poora n maan lene se exact count galat aayega."
  },
  {
    id:"halving",topic:3,title:"Why halving gives a logarithm",
    hook:"The help desk narrows a list of 16 possible rooms to half its size after every answer. How many answers leave only one room?",
    body:[
      "The sequence is 16 → 8 → 4 → 2 → 1. Four steps work because 2⁴ = 16. The base-two logarithm asks which exponent produces a given number.",
      "After k exact halvings, n / 2ᵏ remains. Setting this to 1 gives k = log₂ n. The loop uses integer division, so for positive n it runs floor(log₂ n) times. A search that rounds the remaining half upward may need one extra step.",
      "At n = 1 the loop does zero work inside its body. Doubling n adds only one round. Binary search relies on the ability to eliminate a large part of the remaining range safely, usually using sorted data.",
      "If each of n students makes a separate logarithmic lookup, the combined time is Θ(n log n) when every lookup takes Θ(log n)."
    ],
    code:`#include <iostream>
int main() {
    int n = 16, rounds = 0;
    while (n > 1) {
        n /= 2;
        ++rounds;
    }
    std::cout << rounds;
}`,
    options:["8","5","4"],correct:2,
    why:"The five list sizes are connected by four divisions. The starting size is not a division.",
    tryIt:"Compare n = 15, 16, 31 and 32. Write down the four counts and explain where the extra step appears.",
    hindi:"Har step mein aadha bachta hai. 16 se 1 tak 4 divisions lagte hain. 32 se shuru karoge to bas ek division aur lagega."
  },
  {
    id:"space",topic:4,title:"Do you need a second list?",
    hook:"The treasurer wants the total of all donations. Should you copy each payment into a new list before adding it?",
    body:[
      "Space complexity measures how memory requirements grow. Here auxiliary space means the extra working memory beyond the supplied input and required output. Count what is alive at the same time.",
      "The input array stores n amounts. The running total and loop variable use a fixed number of machine words. The scan therefore takes Θ(n) time and Θ(1) auxiliary space. Including the stored input gives Θ(n) total space.",
      "A copy of all amounts would use Θ(n) extra space. If you only need the final total, you can also read one amount at a time, add it and discard it. This is a streaming approach.",
      "A different requirement changes the answer. Keeping the total after every donation requires n output values. Say explicitly whether you include that output in your space estimate."
    ],
    code:`#include <iostream>
int main() {
    int amounts[] = {10, 25, 5, 20};
    int total = 0;
    for (int x : amounts) total += x;
    std::cout << total;
}`,
    options:["60","40","20"],correct:0,
    why:"The same variable holds 10, 35, 40 and finally 60. Only its current value is retained.",
    tryIt:"Print total inside the loop instead of after it. Then consider what you would need to store if the totals had to be printed in reverse order.",
    hindi:"Input list pehle se mili hai. Running total har baar usi jagah update hota hai. Extra memory fixed hai, chahe donations kitni bhi hon."
  },
  {
    id:"stack-space",topic:4,title:"Where recursion keeps its work",
    hook:"Four volunteers each pass a request to the next person, then wait for the answer. How many unfinished requests can be waiting together?",
    body:[
      "A recursive function calls itself with a smaller input. sum(0) returns immediately. In sum(3), the addition 3 + sum(2) has to wait until sum(2) returns.",
      "At the deepest point, sum(3), sum(2), sum(1) and sum(0) are active together. Each call needs its own small record, called a stack frame. As answers return, the frames can be released.",
      "In the usual call-stack model without optimizer transformations, n + 1 calls each do constant work and the peak depth is n + 1. Time and auxiliary space are both Θ(n). An iterative sum can keep Θ(n) time with Θ(1) extra space.",
      "For branching recursion, total calls measure work while maximum simultaneous depth determines stack use when every frame has constant size. They can grow at very different rates."
    ],
    code:`#include <iostream>
int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}
int main() {
    std::cout << sum(3);
}`,
    options:["4","6","3"],correct:1,
    why:"The returned values are 0, 1, 3 and 6. Four active frames describe memory use, while six is the sum.",
    tryIt:"Trace sum(5) on paper, then replace the call with a loop. Compare peak live values. Keep the recursive input small and nonnegative.",
    hindi:"Har pending call apna n yaad rakhti hai. Sabse gehri point par kitni calls ek saath active hain, usse stack space samajh aata hai."
  },
  {
    id:"amortized",topic:5,title:"The occasional expensive append",
    hook:"A registration desk starts with one slot. Whenever the sheet fills up, the team copies every entry to a sheet twice as large. Is each new registration expensive?",
    body:[
      "Size counts occupied slots. Capacity counts available slots including empty ones. The program simulates copying costs with counters. One new entry costs one write. When full, moving all existing entries costs one extra write per entry.",
      "For eight arrivals, the individual costs are 1, 2, 3, 1, 5, 1, 1, 1. The fifth arrival copies four old entries and writes one new entry. Total writes are 8 + 1 + 2 + 4 = 15.",
      "For n arrivals starting empty, the copy counts are powers of two whose sum is less than 2n. Including the n new writes gives fewer than 3n writes. Dividing this guaranteed total by n gives constant amortized cost. An individual resize can still cost Θ(n).",
      "No probability distribution was needed. Average-case analysis weights possible inputs by their probability. Amortized analysis bounds a whole sequence of operations. std::vector provides amortized constant-time push_back under the usual unit-cost assumptions. Its precise growth factor is implementation-dependent."
    ],
    code:`#include <iostream>
int main() {
    int capacity = 1, writes = 0;
    for (int size = 0; size < 8; ++size) {
        if (size == capacity) {
            writes += size;
            capacity *= 2;
        }
        ++writes;
    }
    std::cout << writes;
}`,
    options:["8","16","15"],correct:2,
    why:"Eight arrivals need eight new writes and seven copies. The next resize occurs on arrival nine.",
    tryIt:"Change 8 to 9. Predict 24 writes. Then grow capacity by just one slot each time. Sum 1 + 2 + … + (n − 1) to explain why this policy becomes quadratic.",
    hindi:"Kisi ek append par poori list copy ho sakti hai. Lekin doubling se n appends ka total kaam linear rehta hai. Isliye per append amortized cost constant hai."
  }
]
complexityUnits.forEach(u=>{u.storage='complexity-'+u.id})
const courses=[
 {topics:introTopics,units},
 {topics:complexityTopics,units:complexityUnits}
]

const reasoningChecks = [
 ["If the desk adds 100 fixed tasks, is the work still O(n)?","Yes. For n ≥ 103, even 2n + 103 is at most 3n. A larger fixed setup changes the threshold."],
 ["Is 2n + 3 also Θ(n²)?","No. Dividing by n² gives 2/n + 3/n², which approaches zero. No positive constant times n² stays below the cost for all large n."],
 ["If every visitor asks for the first name, what is the average cost?","One comparison. A different probability distribution can change the average even though the worst case stays linear."],
 ["Does doubling the teams from 6 to 12 exactly quadruple the games?","The count rises from 15 to 66. The ratio approaches four as n grows because the quadratic term dominates."],
 ["How many halving rounds does 1,024 need?","Ten, since doubling 1 ten times produces 1,024. A full scan would take 1,024 checks."],
 ["Would copying the amounts into a second array change the time bound?","Copying and scanning still take linear time. The extra array changes the auxiliary space from constant to linear."],
 ["Can two recursive calls run one after the other using the same stack space?","Yes. A completed call releases its frame before the next begins. Count the longest active chain for peak stack use."],
 ["Can an append be expensive even when amortized cost is constant?","Yes. Arrival nine costs nine writes. Across nine arrivals the total is 24 writes, still below 3 × 9."]
]
