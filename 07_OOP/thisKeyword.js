// JavaScript this keyword: In javaScript, this depends on how a function is called , it may refer to an object, or be undefined(in strict mode).and its value is determined at runtime based on how the function is invoked.
// ∙ this dynamically refers to the calling object, not where the function is defined 
// ∙ it is used to access an object's properties and methods.
// ∙ Enables flexible, reusable, and constext-awaree code
const person = {
    name: "GeeksforGeeks",
    greet() {
        return `Welcome To, ${this.name}`;
    }
};
console.log(person.greet());

//  Application of this keyword in JavaScript: The this keyword in javacript dynamically referes to the object that is ececuting the current function. its value changes based on how and where it is used, not where it is written.

// 1. Using this in a Method: In a object method, this keyword refers to the object itself, allowing the method to access, interact with, and  modify the object's properties and behavior within its scope.

const person1 = {
    name: 'John',
    age: 30,
    greet() {
        console.log('Hello, my name is ' +
            this.name + ' and I am '
            + this.age +
            ' years old.');
    }
};

person1.greet();

// In a JavaScript function, the behavior of the this keyword varies depending on how the function is invoked.

function greet() {
    console.log('Hello, my name is ' + this.name);
}

const person3 = {
    name: 'Amit',
    sayHello: greet
};
const anotherPerson = {
    name: 'Jatin'
};

greet(); 
person3.sayHello(); 

// Explicit Binding: when we explicitly bind this keyword using the call(), bind(), or apply(), method then this keyword default reference is changed to the object called using the above-specified methods.
// explicit binding using call() method
greet.call(anotherPerson); 

// Using this alone(global context: In JavaScript, the value of this in the global context depends on where it is used and whether strict mode is enabled. In browsers, this usually refers to the global window object, while in strict mode, it becomes undefined inside regular functions.
// ∙ In the global scope, this refers to the global object (window in browsers).
// ∙ Inside a regular function, this refers to the global object in non-strict mode.
// ∙ In strict mode, this inside a regular function is undefined.


console.log(this); // In a browser, this will log the window object

function verifyAge() {
    console.log(this);
}
// window in non-strict mode,

// undefined in strict mode,
verifyAge();


// 4. Implicit Binding: when we a call a function as a method as a method of the object this keyword regers  to the calling function.
const person4 = {
    name: "Ram",
    age: 22,
    greet: function () {
        return `Hello ${this.name}, you are ${this.age} years old`
    }
}
console.log(person4.greet());


// Arrow function Binding: Arrown functions do not have their own this value, Instead, they inherit this from the surrounding(lexical) scope, which means the value of htis is determined by the where the function is defined, not how it is called.
const person5 = { 
    name: "Sita",
    age: 25,
    greet: () => {
        return `Hello ${this.name}, you are ${this.age} years old`;

    }                         
}

// 7. Precendence order of this keyword: The precedence order of the this keyword in javascript follows a clear order: bind() has the highest priority, followed by call() and apply(), then object method invocation, and finally the global scope,
/* JavaScript bind() Method: the bind() method permanently fixes the value of this to a specific object for a function,
JavaScript call() and apply() Method: call() and apply() methods invoke a function immediately while explicitly assigning this to a chosen object.
JavaScript Object Method: When a function is called as an object’s method, this refers to that object.
JavaScript Global Scope: In the JavaScript global scope, when no specific execution context is provided, the this keyword refers to the global object (such as window in browsers), but in strict mode, it becomes undefined.
 */अ
