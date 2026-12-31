// Inheritance in JavaScript is a mechanism that allows one object or class to acquire properties and methods from another. It helps in code reusability and creating hierarchical relationships between classes.
// ∙ Allows resuse of properties and methods from a parent class.
// ∙ Implemented using the extends keyword in ES6 classes.
// ∙ Supports methods overriding in child classes.


// 1. Prototype-based inheritance: JavaScript uses prototypes to share properties and methods among objects, enabling reuse across instances.
function animal(name){
    this.name = name;
}
animal.prototype.speak = function () {
    console.log(`${this.name} makea a sound. `);
};

// child constructor function 
function Dog(name) {
    animal.call(this, name);  // Inherit properties
}

// Inherit methods from Animal 
Dog.prototype = Object.create(animal.prototype);
Dog.prototype.constructor = Dog;

// Adding a new method to Dog 
Dog.prototype.bark = function() {
    console.log(`${this.name} barks: Woof!`);
};

// Creating an instance 
const myDog = new Dog("Buddy");
myDog.speak();
myDog.bark();


// Class-based Inheritance: This code demonstrates class inheritance in JavaScript, where a child(two extends a parent class(one). The child class inherits properties and methods from the parent class.
class one {
    constructor(name) {
        this.name = name
    }
    speaks() {
        return `my name is ${this.name}`
    }
}
class two extends one {
    constructor(name) {
        super(name)
    }
}
const o = new two('Pranjal')
console.log(o.speaks());

// Mixins: This code demostrates prototypal inheritance and object merging using Object.assign(), allowing a constructor function (Person) to inherit methods from multiple objects(one and two).
const one1 = {
    speak() {
        return `${this.name} walks`
    }
}
const two1 = {
    walks() {
        return `${this.name} walks`
    }
}
function Person(name) {
    this.name = name
}
// The Object.assign(): function in JavaScript copies all enumerable own properties from one or more source objects into a target object, and returns that modified target object.

Object.assign(Person.prototype, one1,two1)  // merges methods form one1 and two1 into Person.prototype, so alal instances of Person inherit these methods.
const person1 = new Person('Pranjal')
console.log(person1.speak())
console.log(person1.walks())

// 4. Inheritance with Object.create() : Object.create() in JavaScript creates a new object that uses another object as its prototype, allowing it to inherit all its properties and methods.

let obj = {
    name: 'Pranjal',
    age: 21,
    prints() {
        return `my name is ${this.name}`
    }
}
//  The Object.create() method is a static method used to create a new object using an existing object as its prototype.
let obj1 = Object.create(obj)
obj1.name = 'Hello'
console.log(obj1.age)
console.log(obj1.prints())

// others ways to achive or modify inheritance: 
// 1. Inheritance with object.setsPrototypeOf() : this code demostrates prototypal inheritance using Object.setPrototypeOf(), which sets one object (two) as the prototype of another (one). This allows one to access properties from two.
const one2 = {
    speak() {
        return `${this.name} speaks`;
    }
}
const two2 = { name: "pranjal"}
// The Object.setPrototypeOf() function is used to change the prototype (i.e., the internal [[Prototype]] property) of an existing object at runtime.
Object.setPrototypeOf(one2,two2)  // dynamically changes the prototypes of the one2 object to the two2 object
console.log(one2.speak());

// factory functions for inheritance: Factory functions are a pattern for creating and returning objects without using th new keyword. They simplify object creation and can be combined whith inheritance techniques such as Object.create().
function createPerson(name) {
    return {
        name: name,
        greet() {
            return `Hello my name is ${this.name}`
        }
    };
}
const one = createPerson('Pranjal')
const two = createPerson('Pranav')
console.log(one.greet())
console.log(two.greet())
