const units = [
  {
    title: "Your first program",
    hook: "It’s your first week on campus. The festival team needs a welcome sign on the lab screen. Make it say “Hello, campus!”",
    body: [
      "The text you see when the program runs is called output. Changing a message inside the quotes changes what the audience sees.",
      "Read the line with std::cout first. The << sends text to the screen. The double quotes mark where the text starts and ends. The semicolon ends the instruction.",
      "The first line brings in the tools for input and output. std:: tells C++ to look in its standard library, a collection of ready-made tools.",
      "The program starts in main(). The curly braces hold its instructions. The int before main says it returns a whole number to the system. Returning 0 signals success."
    ],
    code: `#include <iostream>

int main() {
    std::cout << "Hello, campus!";
    return 0;
}`,
    options: ['"Hello, campus!"', 'Hello, campus!', 'Hello, campus!0'],
    correct: 1,
    why: "Only the characters inside the quotes appear. The 0 goes back to the system. We never sent it to std::cout.",
    tryIt: "Replace campus with your name. Keep the quotes, then run the program again.",
    hindi: "Screen par wahi dikhega jo cout ko bheja. Quotes text ki boundary hain. Return 0 system ko batata hai ki program theek se chala."
  },
  {
    title: "Count the tickets",
    hook: "The desk has 17 tickets. Five friends arrive together. How many tickets can you still sell?",
    body: [
      "A variable is a named place to store a value. In int tickets = 17, int is the type, tickets is the name and 17 is the starting value. Use int for whole numbers, double for fractional values and bool for true or false.",
      "The minus sign is an operator. It combines two values to produce their difference. The other basic arithmetic operators are +, * and / for addition, multiplication and division.",
      "In tickets = tickets - 5, first work out the right side using the old count. Then store the result in tickets. This use of = means assignment."
    ],
    code: `#include <iostream>

int main() {
    int tickets = 17;
    tickets = tickets - 5;
    std::cout << tickets;
    return 0;
}`,
    options: ["17", "tickets", "12"],
    correct: 2,
    why: "The old count is 17. Subtracting 5 gives 12. The assignment stores 12, and cout reads the updated count.",
    tryIt: 'Put double quotes around tickets on the cout line. Predict how the output changes before running it.',
    hindi: "Pehle right side ka hisaab hota hai. Phir naya answer purani value ki jagah store hota hai. Bina quotes ke tickets ki value print hogi."
  },
  {
    title: "Decide who gets in",
    hook: "Exactly 12 seats remain. A dance team asks for 12. Should the whole team get in?",
    body: [
      "A condition is a question with a true or false answer. The operator >= asks whether the left value is greater than or equal to the right one. Use == to test equality.",
      "An if statement runs the first block when the condition is true. Otherwise, the else block runs. Only one message will appear.",
      "An exact fit is a boundary case. Test requests for 11, 12 and 13 seats to check both sides of the rule."
    ],
    code: `#include <iostream>

int main() {
    int seats = 12;
    int request = 12;
    if (seats >= request) {
        std::cout << "Admit";
    } else {
        std::cout << "Wait";
    }
    return 0;
}`,
    options: ["Admit", "Wait", "AdmitWait"],
    correct: 0,
    why: "12 is equal to 12, so >= is true. A strict > check would turn away a group that fits exactly.",
    tryIt: "Change >= to >. Which of the three requests now gets a different result?",
    hindi: "Jitni seats maangi hain utni hi available hain. >= mein equality bhi allowed hai, isliye team andar ja sakti hai."
  },
  {
    title: "Start the countdown",
    hook: "The stage lights are on. You have three seconds to cue the band. Can one line print all three numbers?",
    body: [
      "A loop repeats a block of instructions. Read the three parts of this for loop in order. Start with n equal to 3. Before each round, check whether n is positive. After each round, --n subtracts one.",
      "The loop prints the current number followed by a space. Once the condition becomes false, execution continues after the closing brace. The output appears immediately because this program does not pause between numbers."
    ],
    code: `#include <iostream>

int main() {
    for (int n = 3; n > 0; --n) {
        std::cout << n << " ";
    }
    std::cout << "Go!";
    return 0;
}`,
    options: ["3 2 1 0 Go!", "3 2 1 Go!", "2 1 Go!"],
    correct: 1,
    why: "The first print happens before the first subtraction. After 1 prints, n becomes 0. The test fails and Go! prints once.",
    tryIt: "Include zero in the countdown by changing just the condition. Then try starting at zero with the original condition.",
    hindi: "Har round se pehle condition check hoti hai. Print karne ke baad n ek kam hota hai. Jab n zero hua, loop ruk gaya."
  },
  {
    title: "Write a price calculator",
    hook: "Tickets cost 40 rupees each. Two groups want separate bills. Where could you change the price once for both groups?",
    body: [
      "A function gives a name to a task. The first int in int bill(int count) means the answer is a whole number. The name count is a parameter, a local variable that receives a value when the function is called.",
      "Calling bill(2) gives count the value 2. The return statement sends the calculated price back to the call. Each call gets its own count.",
      "Execution still starts in main. Here the two bills are calculated first, then printed with a space between them."
    ],
    code: `#include <iostream>

int bill(int count) {
    return count * 40;
}

int main() {
    int first = bill(2);
    int second = bill(3);
    std::cout << first << " " << second;
    return 0;
}`,
    options: ["2 3", "200", "80 120"],
    correct: 2,
    why: "The calls calculate 2 × 40 and 3 × 40 separately. The program never adds the two bills.",
    tryIt: "Raise the price to 50. Can you make both bills change by editing just one line?",
    hindi: "Function ek baar likho aur alag values ke saath bulao. Har call apna bill calculate karke wapas bhejti hai."
  },
  {
    title: "Fix the missing sale",
    hook: "A volunteer sells a ticket, but the desk still shows the old count. Did the volunteer update a copy?",
    body: [
      "An ordinary int parameter receives a copy. Changing that copy leaves the original variable alone. A reference, written int& here, gives the function another name for the original variable.",
      "In sell(remaining), the name stock refers to remaining. The word void says this function returns no value. Its job is to update the existing count.",
      "Use a reference when changing the caller’s variable is intentional. For a simple calculation like bill, a copy is often easier to follow."
    ],
    code: `#include <iostream>

void sell(int& stock) {
    --stock;
}

int main() {
    int remaining = 5;
    sell(remaining);
    std::cout << remaining;
    return 0;
}`,
    options: ["4", "5", "1"],
    correct: 0,
    why: "There is one count with two names. Subtracting one through stock changes remaining from 5 to 4.",
    tryIt: "Remove only the & from int& stock. Run again and explain why the sale disappears.",
    hindi: "Reference mein stock aur remaining ek hi variable ke do naam hain. & hataoge to function sirf copy badlega."
  },
  {
    title: "Find the right counter",
    hook: "You manage two ticket counters. One display must show whichever counter you select. How can it switch between them?",
    body: [
      "Each variable has a location in memory. Its address tells the computer where to find it. In an expression, &east gives the address of east. This use of & differs from the reference declaration in the previous lesson.",
      "A pointer stores an address. The declaration int* selected says selected can point to an integer. Reading *selected follows that address to get the integer stored there.",
      "A pointer can switch targets. It can also hold nullptr, which means it points to no object. Only follow a pointer when it points to a live object."
    ],
    code: `#include <iostream>

int main() {
    int east = 4;
    int west = 9;
    int* selected = &east;
    std::cout << *selected << " ";
    selected = &west;
    std::cout << *selected;
    return 0;
}`,
    options: ["4 4", "4 9", "9 9"],
    correct: 1,
    why: "The first read follows the address of east. After reassignment, the second follows west. The counts themselves stay unchanged.",
    tryIt: "Insert *selected = 7 after switching to west. Add the semicolon, then print west to check which count changed.",
    hindi: "Pointer address rakhta hai. *selected us address par rakhi value deta hai. Address badalne se display doosre counter ko padhne lagta hai."
  },
  {
    title: "Build a ticket desk",
    hook: "The last ticket is gone, but someone taps Sell again. Can the desk itself prevent a negative count?",
    body: [
      "A class defines the data and actions of a new type. Desk is the type. An object is one instance of that type. Here each new Desk starts with one ticket.",
      "The count is private by default in a class. Code in main can use the public functions. The dot in gate.sell() asks the gate object to run its sell function.",
      "The check inside sell protects a rule that should always hold. The count must stay at least zero. The left function reports how many tickets remain.",
      "The semicolon after the class closing brace finishes the type definition. The braces around each function contain its instructions."
    ],
    code: `#include <iostream>

class Desk {
    int tickets = 1;
public:
    void sell() {
        if (tickets > 0) {
            --tickets;
        }
    }

    int left() {
        return tickets;
    }
};

int main() {
    Desk gate;
    gate.sell();
    gate.sell();
    std::cout << gate.left();
    return 0;
}`,
    options: ["-1", "1", "0"],
    correct: 2,
    why: "The first sale changes 1 to 0. During the second call, 0 > 0 is false. The desk skips the subtraction and still has zero tickets.",
    tryIt: "Create a second object with Desk sideGate; and print sideGate.left() after both sales at gate. Why does the second desk still have one ticket?",
    hindi: "Har Desk object ka apna count hai. Sale se pehle check hota hai ki ticket bachi hai ya nahi. Zero par dobara sale karne se count negative nahi hota."
  }
]

units.push({
 title:"Run the box office",
 hook:"Your festival has 17 seats left. Instead of rewriting the program for every group, let the volunteer enter the group size. Try the sample input 5.",
 body:[
 "Input is information supplied to a running program. Type a whole number in the Input box before pressing Run. std::cin >> group reads it into group. The arrows point towards the variable receiving the value.",
 "The first condition catches a failed read. The ! operator means “not”. The next condition checks the allowed range. The two vertical bars mean “or”, so either a nonpositive request or a request above 17 is rejected.",
 "A successful sale subtracts the group size from the available seats. Each press of Run starts a new program with 17 seats. The program processes one request at a time."
 ],
 code:`#include <iostream>

int main() {
    int group = 0;
    if (!(std::cin >> group)) {
        std::cout << "Enter a number";
    } else if (group < 1 || group > 17) {
        std::cout << "Invalid request";
    } else {
        std::cout << 17 - group;
    }
    return 0;
}`,
 input:"5",options:["5","12","Invalid request"],correct:1,
 why:"With input 5, both range checks are false. The final branch prints 17 minus 5.",
 tryIt:"Test 0, 17, 18 and the word hello separately. Which input sells the last seat? Then change the capacity to 25. Can you store it in one variable so you only have to edit one line?",
 hindi:"Har baar Run se pehle group size likho. cin usse padhta hai. Agar group 1 se 17 ke beech hai, to bachi hui seats dikhti hain."
})

// Preserve the original nine URL fragments, saved drafts and quiz results.
units.forEach((unit, index) => { unit.id = String(index+1); unit.storage = index })
const introTopics = [
 "Variables and Data Types","Operators","Input and Output","Conditional Statements",
 "Loops","Functions","Pass by Value and Reference","Pointers","Dynamic Memory Allocation","Classes and Objects"
]
const typeGuide = [
 ["int","int seats = 17;","Whole counts, including zero and negative changes.","Usually 4 bytes"],
 ["long long","long long views = 5000000000LL;","Large whole numbers. LL makes this literal a long long.","At least 64 bits"],
 ["float","float time = 2.5f;","Approximate measurements when storage matters. The f selects float.","Typically 6–7 significant digits"],
 ["double","double avg = 2.5;","A good default for averages and measurements.","Typically 15–16 significant digits"],
 ["char","char gate = 'A';","One narrow character unit, such as an English letter.","1 byte"],
 ["std::string",'std::string id = "007";',"Text of variable length. Keeps leading zeros. Include <string>.","Length varies"],
 ["bool","bool paid = true;","A yes or no decision. Prints 1 or 0 by default.","Usually 1 byte"]
]
const additions = [
 {
 id:"types", topic:0, title:"Choosing a data type",
 hook:"A festival pass shows 007, gate A, price ₹75.50 and a paid tick. Which fields should you add together? Which must keep their exact spelling?",
 body:[
 "A type tells C++ which values a variable can hold and what operations mean. In int seats = 17, the type is int, the name is seats and the initial value is 17. A later assignment changes the value while the declared type stays the same.",
 "The number 7 counts seats. The character '7' represents one printed digit. The text \"007\" is an identifier. Adding 1 to the number gives 8. Adding the text \"1\" to a std::string containing \"007\" joins the text to produce \"0071\".",
 "Single quotes mark one character. Double quotes enclose text. Even one letter in double quotes is a string literal. std::string is a standard library class for storing and editing text. The other types in the guide are built into C++.",
 "The first line prints 8, a space and 0071. The second prints the gate letter and the payment flag. std::boolalpha asks the output stream to spell true and false instead of printing 1 and 0."
 ],
 code:`#include <iostream>
#include <string>

int main() {
    int seats = 7;
    std::string pass = "007";
    char gate = 'A';
    bool paid = true;
    std::cout << seats + 1 << " " << pass + "1" << '\\n';
    std::cout << gate << " " << std::boolalpha << paid;
}`,
 options:["8 8\nA true","8 0071\nA true","71 0071\nA 1"], correct:1,
 why:"The first + adds numbers. The second joins text. std::boolalpha prints the word true.",
 tryIt:"Change paid to false and remove std::boolalpha <<. Run again. What does the final 0 mean? Change the pass to 0007 inside the quotes and check that all three zeros survive.",
 hindi:"7 seats par calculation karoge, isliye int. Pass ID 007 mein zero bhi zaroori hain, isliye string. Gate ka ek letter char hai. Payment hua ya nahi, ye bool hai."
 },
 {
 id:"integers",topic:0,title:"Whole numbers and their limits",
 hook:"Each ticket costs 50,000 paise. A festival sells 100,000 tickets. Will the result fit in the same type as the two inputs?",
 body:[
 "A bit stores one of two values. With 8 bits there are 256 patterns. An unsigned 8-bit integer uses them for 0 through 255. A typical signed 8-bit integer uses them for −128 through 127. Signed types allow negative balances. Unsigned subtraction below zero wraps to a large value.",
 "C++ guarantees minimum widths of 16 bits for short and int, 32 for long and 64 for long long. Common systems use 32-bit int, with values from −2,147,483,648 to 2,147,483,647. long can be 32 or 64 bits. sizeof(int) reports bytes on your platform.",
 "The result is 5 billion paise. On a 32-bit int system, multiplying two ints first would overflow before assignment to long long. Signed overflow has undefined behavior. Starting with 1LL makes the first multiplication use long long.",
 "For exact money calculations with two decimal places, storing whole paise avoids floating-point rounding. Check that the largest possible total fits your chosen type."
 ],
 code:`#include <iostream>
int main() {
    long count = 100000;
    long price = 50000;
    long long total = 1LL * count * price;
    std::cout << total;
}`,
 options:["500000","5000000000","5000000"],correct:1,
 why:"100,000 × 50,000 is 5,000,000,000. Starting with 1LL keeps the intermediate product wide enough even if long is 32 bits.",
 tryIt:"Replace total on the cout line with sizeof(int), then sizeof(long), then sizeof(long long). Compare the byte counts. For a type’s exact maximum, include <limits> and print std::numeric_limits<int>::max().",
 hindi:"Har integer type ki ek limit hai. Answer rakhne ke liye bada variable banana kaafi nahi. Multiplication bhi shuru se wide type mein honi chahiye."
 },
 {
 id:"decimals",topic:0,title:"int vs float vs double",
 hook:"Five litres of lemonade are shared equally between two stalls. Why does one program report 2 litres and another 2.5?",
 body:[
 "When both operands are integers, division drops the fractional part towards zero. The expression 5 / 2 becomes 2 before the answer goes into a double. Writing 5.0 / 2 makes the calculation use floating-point division.",
 "A float and a double can both hold fractions. The difference is precision, the number of significant digits kept across the entire number. On common systems float uses 4 bytes and double uses 8. The literal 2.5f is float. The literal 2.5 is double.",
 "Most systems store floating-point values in binary. Values such as 0.1 usually need rounding. std::setprecision(9) asks the printer for nine significant digits so you can see the rounding in the float. It cannot recover digits that were lost during storage.",
 "Use double for ordinary measurements. long double may offer more precision, depending on the implementation. For division with two int variables a and b, use static_cast<double>(a) / b with a nonzero b."
 ],
 code:`#include <iostream>
#include <iomanip>
int main() {
    double first = 5 / 2;
    double second = 5.0 / 2;
    float small = 0.1f;
    double large = 0.1;
    std::cout << first << " " << second << '\\n';
    std::cout << std::setprecision(9)
              << small << " " << large;
}`,
 options:["2.5 2.5\n0.1 0.1","2 2.5\n0.1 0.1","2 2.5\n0.100000001 0.1"],correct:2,
 why:"In this lab integer division runs first. At nine significant digits, the stored float approximation becomes visible. The double also rounds, but the difference is too small to show here.",
 tryIt:"Change 5 / 2 to 5 / 2.0 and predict the first line. Then change setprecision(9) to setprecision(17) and inspect the second line.",
 hindi:"5 / 2 ka hisaab pehle integer mein hota hai. Baad mein double mein store karne se .5 wapas nahi aata. float aur double dono fractions rakhte hain, par double zyada digits sambhalta hai."
 },
 {
 id:"operators",topic:1,title:"Operators",
 hook:"Seventeen people need vans with five seats each. How many vans fill up, how many people remain, and can another van leave?",
 body:[
 "Arithmetic operators +, − and * add, subtract and multiply. For positive integers / counts complete groups and % gives the remainder. 17 = 3 × 5 + 2. Division and remainder require a nonzero divisor.",
 "Use = to assign and == to compare. The comparisons !=, <, <=, > and >= ask whether values differ or fall in a particular order. Their results are bool values.",
 "Logical AND (&&) needs both conditions. OR (||) needs at least one. ! reverses a condition. With && the right side is skipped if the left side is false, so capacity > 0 && people / capacity > 0 safely checks before dividing.",
 "Multiplication comes before addition. Use parentheses to group calculations. people += 2 adds two to the stored count, ++people adds one and --people removes one."
 ],
 code:`#include <iostream>
int main() {
    int people = 17;
    int capacity = 5;
    int left = people % capacity;
    bool spareVan = true;
    std::cout << people / capacity << " " << left << " ";
    std::cout << std::boolalpha << (left > 0 && spareVan);
}`,
 options:["3 2 true","4 2 true","3 0 false"],correct:0,
 why:"Three full vans carry 15 people. Two remain and a spare van is available, so both conditions are true.",
 tryIt:"Set people to 20 and then 21. Which expression tells you whether a spare van is needed?",
 hindi:"17 / 5 se 3 poori vans milti hain. 17 % 5 se 2 log bachte hain. Dono conditions sach hon tabhi && true deta hai."
 },
 {
 id:"io",topic:2,title:"Input and Output",
 hook:"Two groups need tickets. Enter both group sizes in the input box, separated by a space, then run the program.",
 body:[
 "std::cin reads input and std::cout writes output. Both come from <iostream>. Follow the arrows. In cin >> a, the input goes into a. In cout << a, the stored value goes to the output.",
 "Each >> for an integer skips leading whitespace. With input 3 4 the first number goes into a and the next into b. A newline also separates numbers. The character '\\n' starts a new output line.",
 "For text, std::cin >> name stops at whitespace. To read a full name including spaces, include <string>, declare std::string name and use std::getline(std::cin >> std::ws, name). Here std::ws skips leading whitespace.",
 "An invalid number can make the stream fail. This example assumes two valid small counts. The final project checks for failed input."
 ],
 input:"3 4",code:`#include <iostream>
int main() {
    int a = 0, b = 0;
    std::cin >> a >> b;
    std::cout << "Tickets: " << a + b;
}`,
 options:["Tickets: 34","Tickets: 7","Tickets: a + b"],correct:1,
 why:"The two inputs are integers, so + adds them. Only the label is inside quotes.",
 tryIt:"Enter 12 8, then replace a + b with a * b. Predict the new output before pressing Run.",
 hindi:"cin input ko variable mein rakhta hai. cout uski value dikhata hai. 3 aur 4 dono int hain, isliye 7 aayega."
 },
 {
 id:"memory",topic:8,title:"Dynamic Memory Allocation",
 hook:"The number of ticket desks is known only when the festival opens. How can you store one counter per desk and release the storage safely?",
 body:[
 "A local variable normally lasts until its block ends. A new expression creates an object with dynamic storage duration. Its lifetime is independent of the local pointer. For a single object, pair int* p = new int{0} with delete p.",
 "For a group of n integers, new int[n]{} returns a pointer to the first element and initializes every count to zero. Indices start at 0 and end at n−1. Here n is 3, so the last index is 2.",
 "Use delete[] for memory obtained with new[]. Losing the only owning pointer without releasing the allocation leaks memory. Reading a freed element or deleting the allocation twice is invalid. Assigning nullptr clears this pointer, but other copies would still dangle.",
 "For everyday C++, prefer std::vector<int> counts(n, 0). It owns its storage and releases it when the vector leaves scope. Include <vector> and omit the delete[] and nullptr lines when using a vector."
 ],
 code:`#include <iostream>
int main() {
    int n = 3;
    int* counts = new int[n]{};
    counts[0] = 7;
    counts[2] = 4;
    std::cout << counts[0] << " " << counts[1]
              << " " << counts[2];
    delete[] counts;
    counts = nullptr;
}`,
 options:["7 4 0","7 0 4","7 3 4"],correct:1,
 why:"The braces start all three counters at zero. Only the first and last counters change. Printing happens before release.",
 tryIt:"Replace the raw allocation with std::vector<int> counts(n, 0) and include <vector>. Remove both cleanup lines. Verify that the output stays the same.",
 hindi:"new[] se jagah maangi, delete[] se release ki. Pointer ka scope khatam hone par raw allocation khud release nahi hoti. vector ye zimmedari sambhalta hai."
 }
]
additions.forEach(u=>{u.storage=u.id})
const [hello,variables,conditions,loops,functions,refs,pointers,objects,project]=units
;[hello,variables,conditions,loops,functions,refs,pointers,objects,project].forEach((u,i)=>{
 u.topic=[0,0,3,4,5,6,7,9,9][i]
})
loops.body.push("Use for when the counter has a clear start, test and update. A while loop checks before each round and can run zero times. A do-while loop checks after the body, so it runs at least once. break exits a loop and continue skips the remaining work in the current round.")
conditions.body.push("Use else if to test another condition when the first fails. A switch can select among fixed integer or character values. Each case normally ends in break to prevent execution from continuing into the next case.")
units.splice(0,units.length,hello,variables,...additions.slice(0,5),conditions,loops,functions,refs,pointers,additions[5],objects,project)
