// javaScript uses a prototype-based object model where objects inherit properties and behavior for other objects. 
// ∙ Functions, arrayas, and sttrings are specialized objects.
// ∙ Inheritance is handled through  prototypes, rathen than classes.
// ∙ Prototype defines how objects shares properties and methods .

// Prototype in JavaScript:
// In javaScript, a prototype acts as a shared blueprint that stores common methods and properties for objects of the same type.
// ∙ properties and methods added to a prototype are shared across all instances.
// ∙ This mechanism helps optimize memory usage enable inheritances.

Object.prototype.print = function () {
    console.log('I am from object prototype')
}
let b = {
    name: 'Pranjal',
    age: 21
}
b.print()
// the print() method is added to the Object.prototype, so any object (like b) can use it.

// ∙ Most objects hava a prototype, but objects created with Object.create(null) do not.
// ∙ Adding a method or property to Object's prototype will makes it accessible to all objects.
// ∙ Using prototypes avoids code duplication and defining shared methods once. making the code more efficeint.

// Creating constructor function.
// A constructor function in javaScript is used to create and initialize objects using  the new keyword.
// ∙ It defines properties and methods for the objects.
// ∙ Allows creation of multiple objects instances.
// ∙ Enables shared behavior through prototypes.

function Person(name, age) {
    this.name = name;
    this.age = age;
}
Person.prototype.greet = function () {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
}
const n = new Person('Alice', 30);
n.greet();

// Adding method to Prototype: 
// Adding a method to a prototype allows all instances of an object to share the same functionality,
// ∙ The method is defined once on the prototype.
// ∙ All existing and future instances can access it.

let a1 = [1, 2, 3, 4, 5]
let a2 = [5, 6, 7, 8, 9]
Array.prototype.sum = function () {
    let sum = 0
    for (let i = 0; i < this.length; i++) {
        sum += this[i]
    }
    return sum
}
console.log(a1.sum())
console.log(a2.sum())

// Prototype Inheritance: Prototype inheritance is a javaScript mechanism that allows objects to inherit properties and methods from other objects through the prototype chain.
// ∙ Enables shared behavior without duplicating code.
// ∙ Uses prototype to link objects for inheritance.

function Animal(name) {
    this.name = name;
}
Animal.prototype.speak = function () {
    console.log(`${this.name} makes a sound.`);
};

 function Dog(name) {
    Animal.call(this, name); // Call the parent constructor
}
Dog.prototype = Object.create(Animal.prototype); // Set up prototype inheritance
Dog.prototype.constructor = Dog; // Set the constructor property    
Dog.prototype.speak = function () {
    console.log(`${this.name} barks.`);
};
const dog = new Dog('Buddy');
dog.speak(); // Output: Buddy barks.


//?  ADVANCED PROTOTYPE USES CASES
// 1. Extending built-in Objects: JavaScript allows you to extend built-in objects like Array, String, or Object by adding custom methods to their prototypes. This can enhance functionality and provide custom behavior for these objects.
// ∙ Add custom methods to built-in objects such as Array, string, or Object.
// ∙ Makes new functionality available to all instances.

Array.prototype.first = function () {
    return this[0];
};

const arr = [10, 20, 30];
console.log(arr.first());

// 2. Shared Methods for performance Optimization
// Using prototypes helps optimize JavaScript performance by sharing methods across object instance.
// ∙ Methods are defined once on the prototype, not per instance.
// ∙ Reduces memory usage and improves efficiency.


// 3. Dynamic Behavior and Method Overriding: Prototypes allow for dynamic behavior and method overriding, enabling developers to modify or extend the behavior of objects at runtime.
function Person1(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person1('Pranshi', 25);
person1.introduce = function () {
    return `Hi, I am ${this.name} and I am ${this.age} years old.`;
};

console.log(person1.introduce());

/*
 ∙ The introduce is dynamically added to person1 after creation to extend its behavior.
 ∙ Methods can be customized per object without changing the constructor.
 ∙ The method exists only on person1, not other Person instances.
 ∙ Since it’s not on the prototype, other objects don’t inherit it.
*/

// Advantages of Prototypes in JavaScript: 
// ∙ Memory Efficiency: Shared methods avoid duplication across objects.
// ∙ Inheritance Support: Objects inherit properties and methods via prototypes.
// ∙ Flexibility: Methods and properties can be added or changed at runtime.
// ∙ Performance Optimization: Shared methods improve performance with many objects.
// ∙ Code Reusability: Common logic is reused, keeping code clean and maintainable.

// Prototype chain in JavaScript: the prototype chain is a sequence of linked prototypes  through which objects inherit properties and methods.
// ∙ JavaScript searches the object first, then its prototype, and continues up the chain until the prototype, and continues up the chain  until the property is found or null is reached.
// ∙ Functions, arrays, and strings inherit shared behavior through the prototype chain.

let o = {
    name: "Pranjal",
    age: 21
}
let a = [1, 2, 3, 4, 5]
let s = "Hello GFG"
function p() {
    console.log('My name is xyzabc')
}
Object.prototype.common = function () {
    console.log('I am a shared method from prototype')
}
o.common()
a.common()
s.common()
p.common()