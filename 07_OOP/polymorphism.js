// polymorphism in JavaScript: polymorphism is the ability of the same method or function to perfom different actions depending on the objects or arguments.
// In JavaScript, polymorphism works in two primary ways:

// Method Overriding: A child class overrides a method of its parent class.
// Method Overloading (simulated): A function behaves differently based on the number or type of its arguments.


// Method Overriding: methods overriding occures when a subclass provides its own specific implementation of a method that is already defined in its parent class. 
// when you call this method, javaScript will use the subclass's implementation instead of the parent's, which is a runtime decision.
class Animal {
    speak() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Dog barks");
    }
}

class Cat extends Animal {
    speak() {
        console.log("Cat meows");
    }
}

const dog = new Dog();
dog.speak(); 

const cat = new Cat();
cat.speak();
// Dog and Cat overrides the speak() method defined in the Animal class.

// Method Overloading(simulated) : Javascript does not support true method overloading, but it can be simulated by handling different numbers or type of arguments within a single function.
class Calculator {
    add(a, b) {
        if (b === undefined) {
            return a + a; 
        }
        return a + b; 
    }
}

const calc = new Calculator();
console.log(calc.add(2)); 
console.log(calc.add(2, 3));

// Polymorphism with functions and Objects: polymorphism cna also be implemented using functions and objects in JavaScript.
const dog1 = {
    speak() {
        console.log("Dog barks");
    }
};

const cat1 = {
    speak() {
        console.log("Cat meows");
    }
};

function makeSound(animal) {  // polymorphism based on the different object passed .
    animal.speak();
}

makeSound(dog1);
makeSound(cat1);


// Use Cases of Polymorphism
// UI Components: Different types of UI elements like buttons, text fields, and checkboxes can have unique behaviors but have common interfaces.
// Database Operations: Methods for different database types can share a common interface while implementing specific logic.
// File Handling: Implementing the different behaviors but using the same method for reading, writing, and parsing different file formats.
// API Responses: Function can be used for handling the different types of API responses.