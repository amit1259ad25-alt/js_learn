// data defines what types of the values a variable can hold and how those values behave in a program . They deteremine how data is stored in memory and how operatios like comparision, calculation, and conversion work. 
// ∙ Each data type has its own methods and operations that control how it can be used.
// ∙ Understading data types helps prevent errors and makes code more efficient and reliable.

/**
 *                      Data Types in Javascript
 *                                 │
 *         ┌───────────────────────┴───────────────────────┐
 *         ▼                                               ▼
 * Primitive Data types                          Non-primitive Data types
 *         │                                               │
 *   ┌─────┴─────┐                                         ├── object
 *   ▼           ▼                                         ├── Arrays
* Numeric   Non-Numeric                                    ├── function
*  Type        Type                                        ├── Date object
*   │           │                                          └── regular expression
 *  ├── Number  ├── String
 *  └── bigint  ├── Boolean
 *               ├── Null
 *               ├── Undefined
 *               └── Symbol
 */

// Primitive Data Type : Primiteve data types in JavaScript reperesent simple, immutable values, stored directly in memory, ensuring efficiency in both memory usage and performance.

//  1. Number
/*
JavaScript numbers are primitive data types, and unlike other programming languages, you don't need to declare different numeric types like int, float, etc. JavaScript numbers are always stored in double-precision 64-bit binary format IEEE 754. This format stores numbers in 64 bits:

0-51 bits store the value (fraction)
52-62 bits store the exponent
63rd bit stores the sign 


 ⋅ Integers and floating-point numbers are both represented using this format.
 ⋅ The numeric precision is 53 bits, allowing for an accurate representation of integer values ranging from -2^53 + 1 to 2^53 - 1.
 ∙ JavaScript allows writing extra-large or extra-small numbers using scientific (exponent) notation.
 --> Integer Precision: Integers (numbers without a period or exponent notation) are accurate up to 15 digits.
*/
// decimal integral number.
let n1 = 2;
console.log(n1)
// decimal fractional number
let n2 = 1.23;
console.log(n2)
// decimal infinity 
let n3 = Infinity;
console.log(n3)
// NaN type number.
let n4 = `something here too` / 2;
console.log(n4)    // NaN : Not a Number.

// octal number: If the number starts with "0o"and "0O" the following digits are smaller than 8, It will be parsed as an Octal Number.
let o = 0o562;
console.log(o)  // 370 decimal equivalent 
// Binary numbers: They start with "0b" or "0B" followed by 0's and 1's.
let bin = 0b11;
console.log(bin)   // 3
// Hexadecimal numbers: They start with 0x or 0X followed by any digits belonging to (0123456789ABCDEF)
let h = 0XABC12
console.log(h);   // 703506

// Number-Coersion in JavaScript : in javascript, coersing refers to the automatic or implict conversion of values from one daata type to another. When different types of operators are applied to values. JavaScript performs type coersion to ensure that the operation can proceed. 
// 1. Undefined to NaN 
const res3 = undefined +10;
console.log(res3) // NaN
// 2. Null to 0 : the value null is coerced to 0 when used in arithmetic operations.
const total1 = null+5;
console.log(total1); // 5
// Boolean to Number: Boolean values(true and false) are coverted to numbers: 1 for true and 0 for false.
const num2 = true +23 ;
console.log(num2)  // 24
// String to number: when performing arithmetic operations, javaScript converts strings to numbers. It the string cannot be paesed as a Valid number. It returns NaN.
const s5 = "42";
const s6 = 'hello';
const strToNum1 = Number(s5);
const strToNum2 = Number(s6);

console.log(strToNum1); // 42
console.log(strToNum2);  // NaN 



console.log(9999999999999999)  // 16times 9 result in 10000000000000000  1 and 15 zeros.

/* Common ways NaN is triggered in JavaScript:Invalid conversions: Trying to parse non-numeric text into a number (e.g., parseInt("hello")).Math with undefined values: Performing math operations with an unassigned variable (e.g., 5 + undefined).Indeterminate forms: Math operations that mathematically don't result in a real number (e.g., 0 / 0 or Math.sqrt(-1)).*/

// String:  a string in JavaScript is a series of characters that are surrounded by quotes. There are three types of quotes in JavaScript, which are.
// Strings have three type in js.   single-qouted string     double-qouted string    backtick-string(template)

let s1 = 'hello'
console.log(s1)
let s2 = "hello"
console.log(s2)
let s3 = `backtick ${34 + 56}`      // template string 
console.log(s3)   // backtick 90
let s4 = ` 
       This is a 
       multiline
       string`;
console.log(s4)
// creating using the string constructor, are treated as object 
let s8 = new String("This is a string");
console.log(s8)   //  [string: 'This is a string']
// Breaking long string: Using a backslash(\) to break a long string is not recommended, as it is not supported in strict mode. Instead, use template literal or string  concatention.
const str4 = "'GeeksforGeeks' is \ a learning portal";
console.log(str4);  
//* NOTE: This method might not be supported on all browsers. A better way to break a string by using the string addition, or template string./

// finding substring af a string: we can extract  a portion of a string using the substring() method.
let sk = "There is no co-relation between the java and the javascript"
console.log(sk.substring(12,23))  // co-relation 

// converting the string into the uppercase and lowercase.
console.log(sk.toUpperCase());  // THERE IS NO CO-RELATION BETWEEN THE JAVA AND THE JAVASCRIPT
console.log(sk.toLowerCase())    // there is no co-relation between the java and the javascript

// String search in javaScript: find the first index of a substring within a string  using indexOf() method.
let sk1 = 'def abc abc';
console.log(sk1.indexOf('abc'))  // 4
console.log(sk1.lastIndexOf())   // 8  

// String replace in JavaScript: Replace occurences of a substring using the replace() method. By default, replace() only replaces the first occurence. To replace all occurences, use a regular expression with a flag.
let z = "Learn HTML at GFG and HTML is useful";
console.log(z.replace(/HTML/g, "JavaScript"))  // Learn JavaScript at GFG and JavaScript is useful

// Trimming whitespace from string; Remove leading whitespaces using trim() method.
let y1 = '   learn JavaScript   ';
console.log(y1.trim());

// Access characters from string : access individual characters in a string using bracket notation and charAt() method. 
let s9 = "learn Javascript"
console.log(s9[4])   // n
console.log(s9.charAt(3)) // r 

// String comparision in javaScript: There are some inbuilt methods that can be used to compare strings such as the equality operator and anothere like localCompare() method.
let w = 'Ajay';
let w1 = new String("Ajay")
console.log(w == w1)   // true  (type coercion in case of double equal-to (==), note: The equality operator (==) may return type when comparing a string object with a primitive string due to type coercion. However, === (strict equality) returns false because objects and primitives are different types. The localeCompare() method compares strings lexicographically.
console.log(w === w1)   // false (strict comparision comparing the reference .
console.log(w.localeCompare(w2));  // 0 (means they are equal lexicographically)

//! Are the strings created by the new keyword are same as the normal strings : 
// NO, the string created by the new keyword is an object and is not the same as nornal strings.

// numeric Strings: javaScript automatically converts the numeric strings to numbers in most operations like. 
let u = "100" / "10"
console.log(u);     //   10 


// Boolen: The boolean type has only two values i.e. true or false.
let b1 = true;
console.log(b1)
let b2 = false;
console.log(b2)
// Booleans created with the constructor are treated as the objects. However, these objects are truthy regardless of their values.
let bool = new Boolean(true);
console.log(bool);  // [Boolean: true]
console.log(typeof obj);  // object 
console.log(Boolean(obj));   // true
// logical short-circuiting
let defaultName = "Guest";
let useraName = "" ||defaultName;
console.log(userName);   // Guest 


// Null: The special null value does not belong to any of the other defaut data types. It forms a separate type of its own which contains  only the null values.
let age = null;
console.log(age)

// Undefined: a variable that has declared but not initialized with a value is automatically assigned the undefined value. it means the variable exists, but it has no values assigned to it.
let a;
console.log(a)  // undefined 
/* What is undefined?
undefined is a primitive value automatically assigned to variables in certain situations:

 ∙ Uninitialized Variables: A variable that is declared but not initialized will have the value undefined.
 ∙ Missing Function Return: If a function does not explicitly return a value, it returns undefined by default.
 ∙ Non-Existent Object Properties or Array Elements: Accessing an object property or an array element that does not exist results in undefined. */

let x3; // variable declared but not initialized
console.log(x3); // Output: undefined

function doSomething() {
  // no return statement, so the function returns undefined
}
console.log(doSomething()); // Output: undefined

let obj = {};
console.log(obj.property); // Output: undefined

// DiFFERENCE BETWEEN THE UNDEFINED AND NULL: 
/* Conclusion
undefined indicates a variable hasn’t been initialized, while null is intentionally assigned to indicate no value. Understanding the distinction helps write cleaner, more predictable code in JavaScript, especially when handling default values or checking for missing data . 
*/



// Symbol: symbols introduced in ES6,are unique and immutable primitive values used as identifiers for objects propeties, ensurng that the property keys never collide with one another.
/*
In JavaScript, object property keys are usually strings. However, if two different libraries or pieces of code try to add a property with the same name to the same object, they will overwrite each other.
A Symbol guarantees absolute uniqueness. Even if you create multiple symbols with the exact same description, they are completely distinct values. 
*/
// The method Symbol() returns a new Symbol object.
let sy1 = Symbol("Greeks");      // Symbol(optional_string): the optional_string an optional parameter that acts as a description of Symbol().
let sy2 = Symbol("Greeks");
console.log(sy1.description)    // "Greeks" 
console.log(sy1 == sy2)   // false, as Every symbol is entirely unique. 
// primary usecase: Because symbols are unique, they are ideal for adding "hidden" or private-like properties to objects that shouldn't accidentally be overwritten or accessed by standard loops.
const id = Symbol("userId");

const user = {
  name: "Alice",
  age: 28,
  [id]: 10123 // Using the symbol as a key
};
// Accessing the property
console.log(user[id]); // 10123
console.log(user.id);  // undefined (dot notation looks for a string key named "id")
/*  
🔒 "Hidden" Properties and Iteration
Symbol-keyed properties are skipped by traditional iteration mechanisms. They will not appear in:
 ∙ for...in loops
 ∙ Object.keys(user)
 ∙ Object.getOwnPropertyNames(user)
 ∙ JSON.stringify(user)
 */
// Standard loops ignore symbols
for (let key in user) {
  console.log(key); // Outputs only: "name", "age"
}

console.log(Object.keys(user)); // ["name", "age"]



//BigInt: bigint is a built-in object that provides a way to represent whole numbers greater than 253. The largest number that javaScript can reliably represent with the number primitive is 253, which is represented by the MAX_SAFE_INTEGER constant.
let b = BigInt("0b1010101001010101001111111111111111");
console.log(b);
// BigInt is used to handle integers larger than 64 bits.JavaScript introduced the Bright type in ES2020
const bigN = 123456789012345678901234567890n;   // the n suffix : Notice the letter n at the very end of the number. This is exclicit syntax telling JavaSCript to treat this value as a BigInt data type insted of a standard Number.
console.log(bigN + 1n);     // 12345678901234567891   adding one BigInt value to the bigN.


// NON-Primitive Data types
// the data types that are derived from primitive data types are know as non-primitive data types, It is also known as derived data types or reference data types.

// 1. Object: JavaScript objects are key-value pairs used to store data, created with {} or the new keyboard. They are fundamental as nearly everything in JavaScript is an object.

let gfg = {
    type: "Company",
    location: "Noida"
}
console.log(gfg.type)


// 2. Arrays: An Array is a special kind of object used to store oan ordered collection of values, which can be of any data type.
let a1 = [1, 2, 3, 4, 5];
console.log(a1);

let a2 = [1, "two", { name: "amit", age: 20 }, null, true, 4.56]     // Output: [1,2,3,4,5]
console.log(a2)   // Output: [ 1, 'two', { name: 'amit', age: 20 }, null, true, 4.56 ]

// 3. Fuction: a function in JavaScript is a block of reusable code designed to perform a specific task when called.

// Defining a function to greet a user 
function greet(name) {
    return "Hello, " +name+"!";
}
// calling a function 
console.log(greet("Ajay"))   // Output: -Hello, Ajay!

// Date Object: The Date Object in JavaScript is used to work with dates and times, allowing for date creation, manipulation, and formatting.

// creating a new Date object for the current date and time 
let currentDate = new Date();
// Displaying the current date and time
console.log(currentDate);


// 5. Regular Expression; A RegExp (Regular Expression) in javaScript is an Object used to define search patterns for matching text in strings.

// creating a regular expression to match the word "hello" 
let pattern = /Hello/;

// testing the pattern againt a string 
// Returns false because "hello" is not present 
let result = pattern.test("Hello, world!")

console.log(result);    // Output: true


// data type is given by the (typeof var)
console.log(typeof null)    // output: object 

// bitwise Operations and 32-bit conversion: In javascript, all the numbers are stored in the 64-bit floating-point numbers, as defined by the IEEE 754 standards. However, bitwise operations in javaScript are performed on 32-bit signed integers. this involves a multi-stip conversion process.
// ∙ conversin to 32 -bit signed integer: when a bitwise operation is executed, the 64-bit floating-point number is conveted to a 32-bit signed binary number.
// ∙ conversion Back to 64-bit: the result is converted back to a 64-bit floating-point number.

let n = 5.6;     // stored as a 64-bit floating-point number
let res = n | 0;  // bitwise OR operation
console.log(res);  // Output: 5

// The && Operator Returns Actual Values : Unlike many languages where the &&(logica AND operator) strictly evaluates to a boolean(true or false ), in javascript, it returns the actuala value of the last operand evaluated. The behaviour depends on whether the first operand is true or false
// ∙ if the first operand is False: the operation short-circuits, and the first operand is returned without evaluating the second .
// ∙ if the first operand is True: the second operand is evaluated and returned.
let x = 5;
let y = 0;

// 5 (true) && 0 (false)
let res2 = x && y; 
console.log(res); 

// 5 (true) && 10 (true)
res2 = x && 10;
console.log(res2);  // Output: 10

// NaN is a number: javaScript includes Nan (Not-a-Number) as a value of type number.
console.log(typeof NaN)   // number
console.log(NaN == NaN)    // false 

console.log(typeof 4)    // number 
console.log(typeof 3.5)  // number 

// Strings as immutable Primitives
// In javaScript, Strings are immutable primitives, even though they can be accessed like  arrays.
let s = "Hello"
s[0] = "h";        // No effect
console.log(s)     // Hello
// while string immutability exists in java, javascript's syntac for accessing characters like arrays is unusual. 

// A character is also a string, There is no separate type for characters. A single character is also a string.
let str1 = "gfg"
let str2 = "c" 
console.log(typeof str1)       // string      
console.log(typeof str2)       // string 


// Falsy  Values: false, 0, -0, "", null, undefined, NaN, document.all
// Truthy Values: Everything else.
if("0") console.log("Truthy");
if(0)   console.log("Falsy");    // no Output , because 0 is false it will not execute the 2nd if statement as if statement runs only if condition is true. This behavior doesn't exist in strongly-typed languages like c++ or java.
// This behavior doesn't exist in strongly-typed languages like cpp or java. 

// Type Coercion and Dual Equality
// JavaScript allows automatic type conversion during comparisons (==).  which can yield surparising results.BigInt
console.log(5=="5")
console.log( 5 == "5") 


// Everything is a Object(Sort of): in javascript, fuctions are objects,arrays are object, are even primitive values can behave like objects  temporarily when you try to access properties on them.

// functions are consideredas first-class objects, which means they have the same capabilities as other  objects.

//* can be assigned to a variable

//? Assign a fuction to a variable
const k = function() {
    return 'GFG!';
};
// call the fuction with the variable name 
console.log(k()); // Output: GFG!

//* can be passed to a function 
function fun1(x) {
    return `GFG`;
};
function fun2(fun) {
    console.log(fun())
}
fun2(fun1);   

//* can be returned from functions
function getFun(x) {
     return function(y) {
        return x*y;
    };
}
const res1 = getFun(2)
console.log(res1(5));

//* can have properties and methods 
// Define a function that adds two numbers
function add(a,b) {
    return a+b;
}
// add a custom property to the function
add.description = "Adds two numbers.";
add.multipy = function prod(a,b){
    return a*b;
}
console.log(add(3,4));
console.log(add.description);
console.log(add.multipy(55,55))


// Arrays are Objects: javaScript arrays are actually specialized objects with indexed keys and special properties. They have a length property and are technically instances of the Array construtor.

const arr = [1,2,3];
//* Adding as property to array (NOT RECOMMENDED IN PRACTICE)
arr.name = "numbers array"
arr.Tsum = function totalSum(a=arr){    // passed the dafault value array 
    let sum =0;
    for(let i = 0; i < a.length; i++){
         sum = sum + a[i];
    }
    return sum;
}
console.log(arr.name)
console.log(arr.Tsum())   // Output: 6
for(let key in arr) {
   console.log(` ${key}: ${arr[key]}`);
}
/*  Output: 
0: 1
1: 2
2: 3
name: numbers array
Tsum: function totalSum(a=arr){    // passed the dafault value array 
   let sum =0;
   for(let i = 0; i < a.length; i++){
        sum = sum + a[i];
   }
   return sum;
} 
*/

//* adding non-integer keys to the array 
arr["key"] = "value";
console.log(arr.key);
// value
console.log(arr)  
/*   Output: 
[
  1,
  2,
  3,
  name: 'numbers array',
  Tsum: [Function: totalSum],
  key: 'value'
]  */

/* Reason to not recommended to treat arrays like normal objects and add properties

Adding non-integer properties to arrays can lead to unexpected issues:

Arrays are typically used to store ordered lists, so adding properties may make code harder to understand.
Some iteration methods, like for...in, will include these properties, which might cause bugs.
Many array methods (like map, filter, and forEach) only work on elements with numeric indices, so the extra properties won’t be included in these operations.
In general, if you need additional properties, it’s better to use an object or another structure instead.

 */


