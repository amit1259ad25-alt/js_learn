// variables in javascript are dynamically typed, meaning you don't need to declare the variables types explicitly.
// Variables can change their data type at runtime, making the language highly flexible but sometimes tricky to debug.



// old style :  var is global scoped  and fuction scoped, wherese the let and const are block scoped
// var is a keyword in javascript used to declare variable and it is function-scoped and hoisted, allowing redeclaration but can lead to unexpected bugs.
var a = 10   

//  preffered for the non-const
// let is a keyword in javaScript used to declare variables and it is block-scoped and not hoisted to the top, suitable for mutaable variables
let b = 20    // termination is optional in the javascript

// preffered for the const 
// const is a keyword in JavaScript used to declare variables and it is Block-scoped, immutable bindings that can't be reassigned, though  objects can still be mutated.
const c = 30;
//* Note:we can change elements or array or objects  even it declared as const.  ( refer to the point no 5 of interesting facts about variables in js)

//* Note:  var can be redeclared within the same scope, but the let and const cannot // Syntax error.

console.log(a);
console.log(b);
console.log(c)  // ; is optional in javascript

// identifiers rules: 
// ∙ must begin with a letter, underscore(_), or dollar sign ($).
// ∙ can contains letters aftewards.
// ' variables names are case-sensitive(e.g. age and Age are different variables).
// ∙ Reserved keywords(like function, clas, return, etc.) cannot be used as variable names.

/*
Interesting Facts about Variables in JavaScript

1. let or const are preferred over var: Initially, all the variables in JavaScript were written using the var keyword but in ES6 the keywords let and const were introduced. The main issue with var is, scoping.


if (true) {
    var x = 10;
    let y = 20;
}
console.log(x);  // 10 (var is function-scoped)
console.log(y);  // Error (let is block-scoped)


2. var is function scoped: Can be accessed outside block if within the function.

if (true) {
  var x = 10; 
}
// Accessible outside the block
// because we are in same function
console.log(x);


3. let and const are block scoped : Cannot be accessed outside block even if inside the same function

if (true) {
  let y = 20;
  const z = 30;
}
console.log(y, z); // ReferenceError


4. var can be redeclared in the same scope, but let and const cannot be

var x = 10;
var x = 20; // Allowed
​
let y = 30;
let y = 40; // SyntaxError
​
const z = 50;
const z = 60; // SyntaxError


5. We can change elements of array or objects even if declared as const.

const ob = { a: 10 };
ob.a = 20; // Allowed
​
const arr = [10, 20, 30]
arr[2] = 40
console.log(arr)  // Allowed
​
/* TypeError in the below lines
obj = { b: 30 }; 
arr = [50, 100] */


/* Lexical Scope
Lexical scope means a function can access variables from the scope in which it was defined. The scope is determined by the code structure, not by where the function is called.





function func1() {
    const x = 10;
​
    function func2() {
        const y = 20;
        console.log(`${x} ${y}`);
    }
​
    func2();
}
​
func1();
This code demonstrates lexical scope, where func2 accesses the variable x from func1 and prints “10 20”. */

/* Module Scope
Module scope refers to variables and functions that are accessible only within a specific JavaScript module. It helps keep code organized and prevents variables from affecting the global scope.

// math.js (module file)
export const number = 10;

export function add(a, b) {
  return a + b;

// main.js (another file)
import { number, add } from "./math.js";

console.log(number);      // 10
console.log(add(5, 3));   // 8
math.js has variables and functions inside its module scope.
They are only accessible in other files when we use export and import.

 */
