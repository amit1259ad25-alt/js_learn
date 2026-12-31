// In JavaScript, a number is stored as a 64-bit floating-point number but bitwise operations are performed on a 32-bit binary number. To perform a bit-operation, JavaScript converts the number into a 32-bit binary number (signed) and performs the operation and converts back the result to a 64-bit number.

// operators are symbols or keywords used to perform operationns on values and variables. They are the building blocks of JavaScript expressions and can manipulate data in various ways .

// Arithmetic Opwrators:  arithmetic operators performs mathematical calculations like addition, substraction, multiplication.etc

const sum = 5+7;       // Addition 
const diff = 10-8;     // Substraction 
const prod = 8*9 ;     // Multiplication 
const div = 10/5;      // Division
const rem = 10%3       // Remainder 
const sq = 5**2        // exponent 

// Assignment Operators: are used  to assign values to variables. They can also perform operations like addition or multiplication while assigning the value.

let n = 10;  // assignment operator
     // shorthand assignment operators.
n += 5;   //  => n = n+5;
n -= 3;   // => n = n-3;
n *= 3;    // => n = n * 3;
n /= 5    // => n = n/5;
n %=3     // => n = n%5;

// Comparission Operators: compare two values and return a boolean (true or false). They are useful for making decisions in conditional statements.
//   <, >, <=, >=. ==, ===,  !==
console.log(10>5)
console.log(10 == "10")

// Logical Operators are mainly used to perform the logical operations that determine the equality or difference between the values.
// includes: && , || , ! 
const a = true , b = false; 
console.log(a && b);   // Logical AND
console.log(a || b);   // Logical OR 
console.log(!a)     // NEGATION 

// Bitwise  operators perform operations on binary representations of numbers.
const res = 5 & 1;   // BITWISE AND  
console.log(res)           //  output: 1
const res2 = 5 | 1   // BITWISE OR  
console.log(res2)          // output: 5
const res3 = 5 ^ 1   // BITWISE XOR  
console.log(res3)          //  output: 4 
const res4 = ~4     // NOT OPERATOR , returns the one's compliment of the operand .(32 bits), Note: ~x = -(x+1) 
console.log(res4)         // output: -5 
const res5 = 32<<2  // LEFT SHIFT OPERATOR:  returns the output after shifting the bits by two places left .
console.log(res5)        // output: 128
const res6 = 32>>2   // Rught signed shift operator: returns the output after shifting the bits by two places right, It is called signed shift because it preserves the sign of the  original number. 
                              // Positive Numbers: Filled with 0s               .Negative Numbers: Filled with 1s.
console.log(res6)        // Output: 8 
const res7 = 32>>>3 // Right unsingned shift operator: returns the output after shift . It does not care about the original sign of the number .It shifts all bits to the right and alsways fills the leftmost empty spaces with 0s.,therefore it is also called zero-fill shift. it does not preserve the sign of the original number .
                             // it replaces the left empty bits with the zero regardless of the original sign of the original number.
console.log(res7)        // Output: 4
const res8 = -32>>>2;
console.log(res8)    // 1073741816

// Note : we can minic the adding 1 from the right side and removeing element from the left (<<<) by using the combination of the bitwise or and left shift 

function hypotheticalLeftShift(value, n) {
    // 1. Shift left normally (fills right with 0s)
    let shifted = value << n; 
    
    // 2. Create a mask of 'n' ones (e.g., if n=2, mask is binary 11, which is 3)
    let mask = (1 << n) - 1; 
    
    // 3. Combine them using Bitwise OR (|)
    return shifted | mask;
}

// Example: Shift 5 (binary 101) left by 1 position
console.log(hypotheticalLeftShift(5, 1)); 
// Output: 11 (binary 1011) -> (5 * 2) + 1


// Note: we can also mimic the the circular left rotation (ROL): A circilar left rotation takes the bits pushed off the left edge and pastes them into the empy6t slots opening up on the right side. 

function rotateLeft32(value, n) {
    // Prevent shifting by more than 32 bits
    n = n % 32; 
    
    // Shift left by n AND unsigned shift right by (32 - n), then combine
    return (value << n) | (value >>> (32 - n));
}

// Example: Let's rotate -32 left by 2 bits
let h = -32; 
console.log(rotateLeft32(h, 2)); 
// Output: -125 (The high sign bits looped perfectly down to the bottom)

//   Ternary operator: is a shorthand for conditional statements. It takes three operands.
const age = 18; 
const status = age>= 18?"Adult": "Minor";
console.log(status);

// Comma Operator(.) mainly evaluates its operands from left to right sequentially and returns the value of the rightmost operand.
let num1, num2;
const res9= (num1 =1, num2 = 2, num1+ num2);
console.log(res9);
// ∙ The final result of the expression is the rightmost value.


// javaScript unary operators: operate on a single operand (e.g. increment,decrement).
let z = 5;
console.log(+z);   // + converts a value to a number.
console.log(-z);  //  - negates a value(change its sign). 

console.log(++z);  // ++ increment a value by 1.
console.log(--z);    // -- decrement a value by 1.

console.log(!z);   //false,  ! converts to boolean and reverse the value(true <-> flalse) 
// typeof returns the data types of a variable.
// delete removesa property from a object.

// javascript relational operational operators is used to complare it's operands and determine the relationaship between them. They return a boolean value(true or false) based on the coparision result.
const obj = { length: 10 };
console.log("length" in obj);
console.log([] instanceof Array);
// 'in' checks if a property exists in an object.
// 'instanceof' checks if an objects is an instance of a constructor.


// java-script chaining operator (?.): The optional chaining operator allows safe access to deeply nested properties without throwing  errors, if the property doesn't exist. 
const obj2 = {name: "Aman",address: {city: "Delhi"}};
console.log(obj2.address?.city);  // Output: Delhi
console.log(obj2.contact?.phone);  // Output: undefined , as the property doesn't exist . 

