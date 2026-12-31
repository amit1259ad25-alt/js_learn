/* In JavaScript, an array is an ordered list of values. Each value, known as an element, is assigned a numeric position in the array called its index.

∙ Arrays can hold any type of data-such as numbers, strings, objects, or even other arrays-making them a flexible and essential part of javaScript programming */

// 1. Creating using literals. 
// empty array
let a  = [];
// creating an array with initialization.
let b = [3,4,5];

// 2. Creating using new Keyword(Constructor): the "array constructor" regers to a method of creating arrays by invoking the Array constructor function .
let k = new Array(2,3);
console.log(k);   // Output: [2,3]
// Note : Both the above methods do exactly the same. Use the array literal method for efficiency, readability, and speed.

// Basic Operations on Array

// 1, Accessing Elements of an array: 
let numbers = [1,2,3,4,5]
console.log(numbers[4]);  // Output:  5
// 2. Modifying the Array Elements: 
numbers[2] = 67;
console.log(numbers[2]);   // Output:  67

// 3. Adding elements to the array using methods like push() and unshift()
let arr = [true,null,0,0.6,"amit",[45,67]]
// ∙ The push() method add the element to the end of the array.
// ∙ The unshift() method add the element to the starting of the array.

// add at the end and returns the count of the array elemets
let w =arr.push(78);
console.log(arr,w);   // Output: [ true, null, 0, 0.6, 'amit', [ 45, 67 ], 78 ] 7
// add  at the strarting and returns the count of the array elements.
 let x =arr.unshift("addStart");
console.log(arr, x)  // Output: [ 'addStart', true, null, 0, 0.6, 'amit', [ 45, 67 ], 78 ] 8

// 4. removing elements from the array: to remove the elements from an array we have different methods like pop(), shift(), splice().
let arr1 = [6,7,"flase",("this is a tuple","hi"),"the next item will be popped","pop"]
// ∙ The pop() method removes an element from the last index of the array.
// ∙ The shift() method removes the element from the first index of the array.
// ∙ The splice(strIdx,nombers) method removes or replaces the element from the first index of the array.

//Removes and returns the first element
let r =arr1.pop()
console.log(arr1,r);    // [ 6, 7, 'flase', 'hi', 'the next item will be popped' ]  pop
// Removes and returns the first element
let t = arr1.shift();
console.log(arr1,t);    // [ 7, 'flase', 'hi', 'the next item will be popped' ] 6
// Removes and returns 2 elements starting from index 1.
let z = arr1.splice(1,2)
console.log(arr1, z);     // [ 7, 'the next item will be popped' ] [ 'flase', 'hi' ]

// 5. Array length
let arr2 = ['hello','bro','what','up','!']
console.log(arr2.length);  // 5

// 6. Increasing and decreasing the array length: we can increas and decrease the array length using the javascript length property;
let arr3 = ["html","css","javascript"]
// increase the array length to 7
arr3.length = 7
console.log(arr3);   // [ 'html', 'css', 'javascript', <4 empty items> ]
// Decrease the arrayy length to 2
arr3.length =2;
console.log(arr3);  // ['html','css']

// 7. Array Concatenation: Combines two or more arrays using the concat() method. It returns new array containng joined arrays elements.
let a1 = [45,23,67,"amit"]
let a2 = ['shah',null]
let c = a1+a2;
console.log(c);   // 45,23,67,amitshah,

// 8. Array to String: we have a buil-in method toString() to converts an array to a string.
let a4= ["HTML", "CSS", "JS"];

// Convert array ot String
console.log(a4.toString());  // HTML,CSS,JS
// 9. Check the typeof an Arrays
console.log(typeof(a4));    // object 

// Recognizing a JavaScript Array
// there are two methods by which we can recognize a JavaScript array: 
// ∙ By using Array.isArray() method
console.log("using the Array.isArray() method: ", Array.isArray(a4))  // using the Array.isArray() method:  true
// ∙ By using instanceof method
console.log("using the instanceof method: ", a4 instanceof Array)   // using the instanceof method:  true

// using the map function to manupulate the array elements .
let num = numbers.map((i)=> i/2 );
console.log(num);  // Output: [ 1,2,3,4,5]


// Problems to be solved for the arrays .
