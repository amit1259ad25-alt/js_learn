// In javaScript fuction binding refers to the process of association a fuction with a specific context(this value). The bind() method creates a new fuction that, when called, has its 'this' keyword set to the provided value
/* 
∙  this Binding: Functions in JavaScript are executed in a context. By default, 'this' refers to the global object or is undefined in strict mode.
∙  Permanent Binding: When a function is bound to a specific object using bind(), it will always use that object as the context when invoked, no matter how it is called.
∙  Partial Application: Function binding can also allow you to pre-fill arguments, creating a partially applied function. 
*/
const person = {
    name: 'GFG',
    greetRegular: function(city ="") {
        console.log('Hello, ' + this.name+ ' from '+city);
    }, 
    // Arrow function.
    greetArrow: () => {
       console.log('Arrow: ' + this.name);
    },
    greetArrowAsACallback: function( ) {
        const arrowGreet = () => {
               console.log( "Hwllo, " + this.name);
        };  
        arrowGreet();
    }

};
// if we have used person.greetRegular() output will be:    Hello, GFG
const greetRegular = person.greetRegular;
// When you write const greetRegular = person.greetRegular;, you are not copying the person object. You are only copying the raw function into a new variable called greetRegular. The function completely forgets where it originally came from.
//Because greetRegular() is no longer attached to person, JavaScript needs to assign a value to this. Its behavior depends on the execution mode of your script:

// Non-Strict Mode (Default browser behavior): this automatically falls back to the global object (which is the window object in a web browser). Since window.name is likely not defined or empty, trying to print this.name will output "Hello, undefined" or "Hello, ".
// Strict Mode ("use strict";): In strict mode, JavaScript protects you from accidentally modifying the global scope. Instead of falling back to the window object, this is simply set to undefined. Running this code in strict mode will cause a crash: TypeError: Cannot read properties of undefined (reading 'name').

greetRegular(); // output, will be: Hello, undefined from    i.e we are in non strict mode . 


// Methods of function Binding. 

// 1. bind() method is used to create a new function that, when called, has its this value set to a specified values, regardless of how the function is invoked.
const boundgreetRegular = greetRegular.bind(person)
boundgreetRegular();     // output: Hello GFG from 

// 2. The call() method invokes the function immediately. Its first argument is the object you want to use as this. Any arguments the function needs are passed in one by one, separated by commas.
greetRegular.call(person,"NOIDA")  // Output: Hello, GFG from NOIDA

// 3. The apply() method works exactly the same way as call(), with one major structural difference: instead of passing extra arguments one by one, you pass them together inside a single array.
greetRegular.apply(person, ["delhi"])  // Hello, GFG from  delhi.

// 4.  Arrow functions behave differently when it comes to the this keyword. They do not have their own this context. Instead, arrow functions inherit the this value from the surrounding lexical context.
// Because of this, methods like bind(), call(), and apply() have absolutely no effect on an arrow function's this value.
/* 
   Regular Functions: The value of this is dynamic. It is determined by how the function is called (e.g., as an object method, a standalone function, etc.)
   Arrow Functions: The value of this is static. It is determined by where the function is written in the code. 
*/

//   A very common mistake is using an arrow function as an object method:
person.greetArrow();   // Output: "Arrow: undefined" (or crash in strict mode)

// Why did the arrow function fail?
// The arrow function does not look at the person object when called. It looks at its surrounding environment when it was created. In this case, the surrounding environment is the global scope (the window object or the global file module), where name does not exist.

// Arrow functions shine brightest when used as callbacks inside other methods,
person.greetArrowAsACallback();   // Output: Hello GFG 
