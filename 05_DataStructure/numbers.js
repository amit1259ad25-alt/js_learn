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
  
// javaScript Number Methods: 
// now, we will use Number methods such as toString(), toExpontial(), toPrecision(), isInteger(), and toLocaleString() method
let x = 21
console.log(x.toString());
console.log(x.toExponential());
console.log(x.toPrecision(4));
console.log(Number.isInteger(x));
console.log(x.toLocaleString("bn-BD"));


/*  Some Facts About Numbers in JavaScript
String Concatenation with Numbers: When you add a string and a number in JavaScript, the result will be a string concatenation.
Javascript numbers which are primarily primitive values can also be defined as objects using a new keyword.
Constants preceded by 0x are interpreted as hexadecimal in JavaScript.   
Javascript numbers are of base 10 by default, but we can use the toString() method to get output in the required base from base 2 to base 36.
Apart from regular numbers, Javascript has BigInt numbers which are integers of arbitrary length. */

// Javascript Number Constructor : in javaScript, a constructor gets called when as object is created using the new keywoard.Constructor
// ∙ Number() constructor returns the number formate for any type of javaScript variable.

/* JavaScript Number Properties
A JavaScript property is a member of an object that associates a key with a value. There are two types of Number properties in JavaScript.

1. Static Property: A static property is a property that has the same value for the entire class.

EPSILON: Number.EPSILON property shows the difference between 1 and the smallest floating-point number greater than 1. 
JavaScript Number Properties
A JavaScript property is a member of an object that associates a key with a value. There are two types of Number properties in JavaScript.

1. Static Property: A static property is a property that has the same value for the entire class.

EPSILON: Number.EPSILON property shows the difference between 1 and the smallest floating-point number greater than 1.
MAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER property represents the maximum safe integer value in javaScript.
MAX_VALUE: Number.MAX_VALUE property represents the maximum numeric value that javaScript can handle.
MIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER property represents the minimum safe integer value in JavaScript.
MIN_VALUE: Number.MIN_VALUE property represents the smallest positive numeric value greater than zero.
NaN: Number.NaN property represents a value that is not a valid number.
NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY property represents the largest negative value, known as negative infinity.
POSITIVE_INFINITY: Number.POSITIVE_INFINITY property represents the largest positive value, known as positive infinity.

2. Instance Property: An instance property is a property that has a new copy for every new instance of the class.

constructor: Return the number constructor function for the object.


JavaScript Number Methods
JavaScript methods are the actions that can be performed on objects. There are types of Number methods in JavaScript.

1. Static Method: If the method is called using the Number class itself then it is called a static method.

isNaN(): Number.isNaN() method determines whether the passed value is NaN and of the type Number.
isFinite(): Number.isFinite() method checks whether the passed value is a finite number.
isInteger(): Number.isInteger() method returns true if the passed value is an integer; otherwise, it returns false.
isSafeInteger(): Number.isSafeInteger() method checks whether the provided value is a safe integer.
parseFloat(): parseFloat() method accepts a string and converts it into a floating-point number.
parseInt(): parseInt() method accepts a string and converts it into an integer value.
2. Instance Method: If the method is called on an instance of a number then it is called an instance method.

 ∙ toExponential(): toExponential() method returns a string representing the number in exponential notation.
 ∙ toFixed(): toFixed()method formats a number using fixed-point notation.
 ∙ toLocaleString(locales, options): toLocaleString() method converts a number into a string using locale-specific formatting. locales: this is an optional parameter. It specifies the languages format to be used. This parameter is also an optional one. It includes maximumFractionDigits that represent a number from 0 to 20 (default is 3). It includes maximumSignificantDigits that represent a number from 1 to 21 (default is 21).
 
 // Declaring an variable a
let a = new Number(159900);

// Creating an dictionary like object and
// include currency and style
let myObj = {
    style: "currency",
    currency: "EUR"
}

console.log(a.toLocaleString("en-GB", myObj));

 ∙ toPrecision(): toPrecision() method formats a number to a specified precision or length.
 ∙ toString(): toString() method returns a string representing the specified Number object.
 ∙ valueOf(): valueOf() method returns the primitive value of a Number object.

*/