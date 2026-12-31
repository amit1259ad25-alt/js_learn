// closure is a function that preserves the outer scope in its scope.
// A closure is the combination of a fuction and its lexical(related to the written geography of the code) environment, allowing the function to access variables from its outer scope even after the outer function has finished executing.
//  ∙    Retains access to outer function variables.
//  ∙    Preserves the lexical scope.
//  ∙    Allows data encapsulation and privacy.
//  ∙    Commonly used in callbacks and asynchronous code.
const globalVariable = "I am global";

function outerFunction() {
  const outerVariable = "I am outer";

  function innerFunction() {
    const innerVariable = "I am inner";
    
    // Looks inside innerFunction, then outerFunction, then global!
    console.log(innerVariable);   // Works
    console.log(outerVariable);   // Works
    console.log(globalVariable);  // Works
  }

  innerFunction();
}

outerFunction();
// I am inner
// I am outer
// I am global

// IIFEs (Immediately Invoked Function Expressions) use closure to encapsulae data within a function, keeping it private and preventing access from the outside, which helps create self-contained modules.
// ∙ Data is scoped to the IIFE.
// ∙ Prevents global namespace pollution.
// ∙ Uses closures for data privacy.
// ∙ Useful for creating modular code.
const counter = (function () {  // The IIFE Pattern: Look at the syntax wrapping the function: (function() { ... })(). Those trailing parentheses () mean execute this function immediately right when the script loads.
    let count = 0;  // The variable let count = 0; is declared inside this temporary function execution block. Because it is inside, it is completely invisible to the outside world.

    return {
        increment: function () {
            count++;
            console.log(count);
        },
        reset: function () {
            count = 0;
            console.log("Counter reset");
        },
    };
})();
// The Trap: The variable let count = 0; is declared inside this temporary function execution block. Because it is inside, it is completely invisible to the outside world.

/* 
When you call .increment(), the code inside looks for count. It checks its own internal lines of code first and doesn't find it. So, it looks inside its hidden backpack. It finds the original count variable sitting right there, changes it from 0 to 1, and logs it

counter.increment(); // Outputs: 2
When you call it a second time, it opens the backpack again. It sees that count is now 1, updates it to 2, and logs it.

In JavaScript, every time you create a function inside another function, the inner function automatically
 packs a hidden backpack containing every variable it could see at the moment it was born. 
*/
counter.increment(); // Outputs: 1 (reaches into the closure backpack, finds count, updates it)
counter.increment(); // Outputs: 2
counter.reset();     // Outputs: "Counter reset" (sets count back to 0 inside the closure)

/* 
          Closure and setTimeout
Closures are helpful in asynchronous programming because they preserve access to variables even after a function has finished executing, which is essential for delayed operations like timers or server requests.

 ∙ Retains state for delayed execution.
 ∙ Works well with callbacks and promises.
 ∙ Useful with timers (setTimeout, setInterval).
 ∙ Helps manage async data flow. 
*/
function createTimers() {
    for (let i = 1; i <= 3; i++) {    // using let creates new binding for each iterations.
      setTimeout(function () {
           console.log(`Timer ${i}`);
        }, i * 1000);
    }
}
createTimers();

/* 
Closures can be confusing with the this keyword because this is determined by how a function is called, not where it is defined, so inside a closure it may not refer to the expected object.

 ∙ this is determined by how a function is called, not by closures.
 ∙ Arrow functions inherit this from their surrounding scope.(lexial scope)
 ∙ Use bind(), call(), or arrow functions when needed.  
*/

function Person1(name) {
    this.name = name;
    
    this.sayName = function () {
        console.log(this.name);
    };

    setTimeout(function () {
        console.log(this.name); 
        // In non-strict mode, this refers to the global object.
        // In strict mode, this is undefined.
    }.bind(this), 1000); 
    // Fix with bind
}/* Block Scoping: Unlike var, variables declared with let are block-scoped. They are completely locked into the closest curly braces {}.
A Brand New Variable Every Time: Every single time the loop cycles (iterates), JavaScript creates a completely fresh, brand-new instance of i in memory for that specific turn.
Unique Backpacks: When the three setTimeout callbacks are created, they don't share the same reference. The first callback grabs a copy of i when it was 1, the second grabs it when it was 2, and the third grabs it when it was 3.
*/

const G = new Person1("GFG");
G.sayName();

/* 
       Common Pitfalls
Memory Leaks: Excessive use of closures may retain unnecessary references to variables, causing memory issues.
Performance Overhead: Overusing closures might lead to larger memory usage due to retained scopes.
Issues Inside Loops: Using var inside loops may cause unexpected behavior because all closures share the same variable.
*/
for (var i = 1; i <= 3; i++) {

    setTimeout(function () {
        console.log(i);
    }, 1000);

}
// All callbacks share the same i variable created with var, so the output is 4 4 4. Using let creates a new binding for each iteration.
/* Here is exactly why JavaScript prints 4 4 4 instead of 1 2 3.
Global/Function Scoping: Variables declared with var do not care about block scopes (like a for loop). var i creates one single i variable that is shared across the entire loop environment.
The Asynchronous Delay: The setTimeout callback does not run immediately. It tells the browser: "Wait 1000 milliseconds, and then run me.
"The Loop Wins the Race: Because JavaScript is incredibly fast, the for loop finishes completely before a single millisecond has even passed. The loop runs until i becomes 4 (which breaks the condition i <= 3).
Sharing the Same Reference: When the 1000ms timer finally expires, all three separate callback functions wake up and look inside their closure "backpacks". Because they were created with var, they all point to the exact same variable i, which is now sitting at its final value: 4.   */ 



// Currying Function in JavaScript: 
// Currying is used in javaScript to break down complex function calls into smaller. more manageable steps. It transforms a function with multiple arguments into a series of functions. each takinga single argument.
/* 
It converts a function with multiple parameters into a sequence of functions.
Each function takes a single argument and returns another function until all arguments are received.
Helps in functional programming by enabling function reusability and composition.
*/


// Normal Function
// function add(a, b) {
//     return a + b;
// }
// console.log(add(2, 3)); 

// Function Currying: Currying is a functional programming technique in JavaScript where a function that takes multiple arguments is transformed into a series of nested functions that take only one argument at a time.
// ∙ It converts a function with multiple parameters into a sequence of functions.
// ∙ Each function takes a single argument and returns another function until all arguments are received.
// ∙ Helps in functional programming by enabling function reusability and composition.
function add(a) {
    return function(b) {
        return a + b;
    }
}

const addTwo = add(5);  // First function call with 5
console.log(addTwo(4));

// Currying with Arrow Functions
// Arrow function can be used to make currying function short:
const add1 = a => b => a + b;
console.log(add1(5)(4));

/* Using Currying in JavaScript
In JavaScript, currying function is used in the following cases:

Partial Application: In the partial application we set some arguments in advance in the function and call it later with the remaining arguments.
Higher-Order Functions: When one function takes the other functions as arguments (eg: map, filter, reduce) in that case we can use the currying function to manage the arguments more effectively.
Functional Programming: Where functions are treated as important and focus is on not changing data and combining functions in those cases currying works perfectly. 
*/


// Example: A Discount CalculatorImagine you run an e-commerce store. You want to calculate total prices after taking a percentage off:javascript// Generic curried function
const applyDiscount = (discountPercent) => (price) => price - (price * discountPercent);

// Create specialized functions by locking in the first argument!
const tenPercentOff = applyDiscount(0.10); 
const blackFridaySale = applyDiscount(0.50);

// Use your specialized functions later on different prices
console.log(tenPercentOff(100));     // Output: 90
console.log(tenPercentOff(50));      // Output: 45
console.log(blackFridaySale(200));   // Output: 100