// Hoisting refers to the behaviour where JavaScript moves the declarations of variables. functions, and classes to the top of their scopes during the compilation phase, this can sometimes lead to surprising results, especially when using var, let, const, or function expressions.
/* 
Hoisting applies to variable and function declarations.
Initializations are not hoisted, they are only declarations.
'var' variables are hoisted with undefined, while 'let' and 'const' are hoisted but remain in the Temporal Dead Zone until initialized. 
*/

// the temporal dead zone(tdz) is the periond in javascript between entering a scope and the initialization of variables declared with let or const, during which accessing them results in an error,
/* 
Variables declared with let and const are hoisted but not initialized.
    Accessing these variables before their declaration throws a ReferenceError.
    Initialization occurs only when execution reaches the declaration line.
    TDZ exists only within the scope where the variable is declared.
    It applies only to let and const, not to var (which is initialized as undefined).

 */
hello(); // TypeError: hello is not a function
var hello = function() {
    console.log("Hi!");
};

// Note: var hoisting lifts declarations, not initializations.


// Type of Hoisting

// hoisting refers to moning declarations to the top of their scope before code execution.

// 1. Variable Hoisteing with var: when you use var, to declare a variable, the declaration is hoisted to the top. but its value is not assigned undtil the code execution reaches the variable's initialization. This results in the variable being assigned unde                                                                                                                                                                                                                                                                                                                                            
console.log(a); // undefined
var a = 5;
// 2. Variable Hoisteing with let and const:  unlike var, let and const are also hoisted, but they remain in a Temporal Dead Zone(TDZ) from the start of the block until their declaration is encountered. accessing them before thier declaration wioo throuw a ReferenceError.
console.log(b);  // ReferenceError: cannot access 'b' before initialization 
let b = 10;
// NOTE: the variable is hoisted, byt it's in the Temporal Dead Zone(TDZ) until the declaration line is executed.
// 3. Function Declaration Hoisting: functions declarations are hoisted with both their name and the function body, This means  the function can be called before its defination in the code .
greet(); // "Hello, Mahima!"
function greet() {
    console.log("Hello, Mahima!");
}
// 4. Function Expression Hoisting
// Function expressions are treated like variable declarations. The variable itself is hoisted, but the function expression is not assigned until the line of execution. This means calling the function before its assignment will result in an error.
hello(); // TypeError: hello is not a function
var hello = function() {
    console.log("Hi!");
};
// Note: The variable hello is hoisted, but since it's a function expression, it’s not initialized until the line is executed.
// 5. Hoisting with let and const in Functions
// Variables declared with let and const inside a function are hoisted to the top of the function's scope, but they remain in the TDZ. This prevents access to them before they are initialized.

function test() {
    console.log(x); // ReferenceError: Cannot access 'x' before initialization
    let x = 50;
}
test();
// 6. Hoisting with Classes
// Classes are hoisted, but they cannot be accessed before they are declared, resulting in a ReferenceError.
const obj = new MyClass(); // ReferenceError
class MyClass {
    constructor() {
        this.name = "Mahima Bhardwaj";
    }
}
// 7. Re-declaring Variables with var
// With var, you can redeclare a variable within the same scope. This is a unique behavior compared to let and const.
var a = 10;
var a = 20; // No error
console.log(a); // 20
// `8. Accessing Variables Declared Later in Loops
// When using var in loops, the loop variable is hoisted to the function or global scope, which can cause unexpected behavior. If you use let, the variable is block-scoped and behaves as expected.
for (var i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log(i); // 3, 3, 3
    }, 100);
}
// 9. Using Hoisted Functions with Parameters
// Functions can be hoisted with their parameters, but any parameters passed to the function are still determined by the invocation, not by the hoisting.

test(10); // 10
function test(num) {
    console.log(num);
}
// 10. Hoisting in Nested Functions
// Hoisting works within nested functions as well. Variables declared with var inside a function are hoisted to the top of that function scope.

function outer() {
    console.log(a); // undefined
    var a = 5;
    function inner() {
        console.log(b); // undefined
        var b = 10;
    }
    inner();
}
outer();
