// Functions in javaScript are reusable blocks of code designed to perform specific tasks. They allows you to organize, reuse, and modularizee code. they can take inputs, perform actions and return outputs.

// In functions, parameters are placeholders defined in the function, while arguments are the actual values you pass when calling the function.
function greet(name) {   // 'name' is a parameter
  console.log("Hello " + name);
}

greet("Alice");  // "Alice" is the argument

// Default parameters: like in cpp, here too we have the default parameters. 
// ∙ Default parameters are used when no arguments is provided during the function call.
// 'If no value is passed, the fuction automatically used the default values.

function greet2(name = "guest") {
    console.log("Hello," +name);
}
greet2();  // Output: Hello, guest
greet2("Aman");  // Output: Hello, Aman

// Return statement: 
// ∙ The return statementis used to send a result back from a function.
// ∙ when return executes, the fuction stops running at that point.
// ∙ The returned value can be stored in a variable or used directly.
function add(a,b) {
    return a+b;  // return the sum
}
let result = add(5,29)
console.log(result) 

// Types of fuctions : Here are all the main types of functions in javascript

// Named fuction: A fuction that has its own name when declared. it's easy to reuse and debug because the name shows up in error messages or stack traces.
function greet3() {
  return "Hello!";
}
console.log(greet3());

// Anonymous function; An anonymous function is a function defined without an excilicit name. It is commmonly used as a callback or assigned to a variable.

// assigning a variable.
const greet4 = function() {
    return "Hi there!";
};

// using as a callback 

// Passing an anonymous function directly as a callback argument
setTimeout(function() {
    console.log("This message appears after 2 seconds!");
}, 2000);

const numbers =[];

// Using an anonymous arrow function as a callback for .forEach()
numbers.forEach(function(num) {
    console.log("Processing number:", num);
});

// Using an arrow function (=>) as a callback inside setTimeout
setTimeout(() => {
    console.log("This message appears after 2 seconds!");
}, 2000);


// 3. fuction Expression: A fuction expression is  a function created as  part of an expression and assigned to a variable or passed to another fuction. it can be named or anonymous.
const add1 = function(a, b) {
  return a + b;
};
console.log(add1(2, 3));

// 4. Arrow function(ES6) : a new way to write functions using the => syntax. they are shorted and do not have their own this binding, which makes then useful in some cases.
const square = n => n*n;
console.log(square(4));

// 5. Immediately Invoked fuction Expression (IIFE): IIFE functions are executed immediately after their definintion.They are ofter used to create local scope for variables , to prevent them from polluting the global scope..
(function() {
    console.log("this runs immediately! ");

})();      // this line calls the function immediately> 
// IIFEs are commonly used to create private scope in JavaScript, allowing variables and functions to be encapsulated and inaccessible from outside the function.
var counter = (function() {
    var count = 0;

    return {
        increment: function() {
            count++;
        },
        decrement: function() {
            count--;
        },
        getCount: function() {
            return count;
        }
    };
})();

// Increment the counter
counter.increment();
counter.increment();
counter.increment();

console.log(counter.getCount()); // Output: 3

// Trying to access the private count variable directly
console.log(counter.count); // Output: undefined (cannot access private variable)
/* Use Cases Of IIFE
Avoid polluting the global namespace.
To create closures in JavaScript.
IIFE is used to create private and  public variables and methods.
It is used to execute the async and await function.
It is used to work with require function. */

 
//  6. A callback function is passed as an argument to another variable and is executed after the completion of that function.

/* 
A callback function is a function that is passed as an argument to another function and executed later.

A function can accept another function as a parameter.
Callbacks allow one function to call another at a later time.
A callback function can execute after another function has finished.  
*/

//   Working of callbacks in JavaScript:
// JavaScript executes code line by line (synchronously), but sometimes we need to delay execution or wait for a task to complete before running the next function. Callbacks help achieve this by passing a function that is executed later.

// callbacks for asynchronous Execution: 
console.log("Start");

setTimeout(function () {
    console.log("Inside setTimeout");
}, 2000);

console.log("End");

/*
Uses of Callbacks in JavaScript
1. Handling Asynchronous Operations
Callbacks are widely used in

∙ API requests (fetching data)
∙ Reading files (Node.js file system)
∙ Event listeners (clicks, keyboard inputs)
∙ Database queries (retrieving data) 

2. Callbacks in Functions Handling Operations
When a function needs to execute different behaviors based on input, callbacks make the function flexible.
function calc(a, b, callback) {
    return callback(a, b);
}

function add(x, y) {
    return x + y;
}

function mul(x, y) {
    return x * y;
}

console.log(calc(5, 3, add));    
console.log(calc(5, 3, mul));

3. Callbacks in Event Listeners
JavaScript is event-driven, and callbacks handle user interactions like clicks and key presses.

document.getElementById("myButton").addEventListener("click", function () {
    console.log("Button clicked!");
});


4. Callbacks in API Calls (Fetching Data)
Callbacks are useful when retrieving data from APIs.

function fetch(callback) {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
        .then(response => response.json())
        .then(data => callback(data))
        .catch(error => console.error("Error:", error));
}

function handle(data) {
    console.log("Fetched Data:", data);
}

fetch(handle);

When to Use and Avoid Callbacks

Use callbacks when
∙ Handling asynchronous tasks (API calls, file reading).
∙ Implementing event-driven programming.
∙ Creating higher-order functions.

Avoid callbacks when:
∙ code becomes nested and unreadable (use Promises or async/await).
∙ you need error handling in asynchronous operations (Promises are better).

*/


function num(n, callback) {
    return callback(n);
}
const sq = (n) => n**2;  // we can say the arrow function to be direct mappint between the input and output. and it is the most clear in the expression body syntac of javascripp arrow function 
console.log(num(5,sq)); 

// 7. constructor function: A special type of the function used to create multiple objects with the same structure. It's called with the new keyword.
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const user = new Person("Neha", 22);  // fuctions in js are also the objects . 
console.log(user.name);

// 8. async function: Functions that handle asynchronous tasks. Declared with async, they return a promise, and you can use await inside then to pause until another. Promise resolves.
async function fetchData() {
    return "Data fetched! ";
}
fetchData().then(console.log);

// 9. Generator Function: Declared with an asterisk *, these functions can pausse execution using yield anrd resume later. Useful for lazy loading values or handling iterators.
function* numbers1() {
    yield 1;
    yield 2;
    yield 3;

}

const gen = numbers1();
console.log(gen.next().value);  // 1
console.log(gen.next().value);   // 2  

// 10. Recursive function: A function that calls itself until a condition is met. very useful for problems like factoril, fibonacci or tree traversals.
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));

// 11. Higher order function that takes another function as a parameter or retunrns another function. these are common in javascript (e.g map, filter, reduce)
function applyOperation(a, b, operation) {
    return operation(a, b);
}
function add(x, y) {
    return x + y;
}
console.log(applyOperation(2, 3, add));

// 12. Nested functions: Functions definded within other functios are called nested functions. They have access the variables of their parents function .
function outerFun(a) {
    function innerFun(b) {
        return a + b;
    }
    return innerFun;
}

const addTen = outerFun(10);
console.log(addTen(5));

// 13. Pure functions: Pure functions return the same output for the same inputs and do not produce side effects i.e. they do not modify state outside their scope. such as modifying global variables, changing the state of objects passed as arguments, or performing I/O operations.
function pureAdd(a, b) {
    return a + b;
}

console.log(pureAdd(2, 3));

// 15. reset parameter function: uses the ... syntax to collect remaining arguments into an array, useful when the number of arguments is unknown.
function sum(...nums) {     // ...  is called spread operator it is used when numbers of the arguments are unknown.
  return nums.reduce((a,b) => a+b,0);
}  
console.log(sum(1,2,3,4));
