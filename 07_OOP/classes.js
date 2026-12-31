// A javaScript class is a blueprint for creating objects,  It allows develops to define properties and methods in a single structure, making code more organized, reusable, and easier to maintain.
// ∙ Introducedv in ES6,classes provide a atructure way to create objects with shared properties and methods.
// ∙ They support object-oriented programming concepts such as inheritance, encapsulation, and modularity.

/*
 class ClassName {
    constructor() {
        // Initialize properties here
    }
    // Define methods here
    methodName() {
        // Method code
    }
} 
*/

// ∙ The class keyword is used to declare a class.
// ∙ The constructor() method is a special method that is automatically called when an instance of the class is created
// ∙ you can define methods inside the class to provide behaviour for objects created from the class.

/*
    Key Features of JavaScript Classes
∙ Encapsulation: Bundles data (properties) and behaviour (methods) together.
∙ Constructor Method: Initializes properties when an object is created.
∙ Inheritance: Allows one class to inherit properties and methods from another.
∙ Code Reusability: Enables the creation of multiple instances with shared functionality.
∙ Simplicity & Clarity: Provides a clear structure for creating and managing objects. 
*/

// creating a simple class
 class animals{
    constructor(type,name){   // The constructor is used to initialize the properties of the objects when an instance is created.
        this.type = type;
        this.name = name;
    }
    intro() {
        console.log(`Hello, my name is ${this.name} and I am a ${this.type}` );
    }
 }
 let dog = new animals('dog',"tommy" );
dog.intro();

// Inheritance in class: Inheritance allows one class to extend another, inheriting its properties and methods while adding or overriding functionality.
class car {
    constructor(make,model,year) 
    {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    di() {
        console.log('${this.year}} ${this.make} ${this.model} ')
    }
} 
class ElectricCar extends car {
    constructor(make,model,year,batterylife){
        super(make,model,year,batterylife);
        this.batterylife = batterylife;
    }
    d(){
        console.log(`battery life: ${this.batterylife} hours`);        
    }
}
let tesla = new ElectricCar("tesla","model 5","2022","24");
tesla.di();
tesla.d();
// ElectricCar inherits from Car, using super to set properties and adds batteryLife and d method.
// An instance (tesla) calls both di to display car details and d to show battery life.

// Creating multiple objects from a class: Using classes to create multiple objects with the same struture but different data.
let curve = new ElectricCar('tata','model 2','2025','34');
curve.di();
curve.d();
