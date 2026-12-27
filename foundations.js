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
