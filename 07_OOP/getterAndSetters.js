// javaScript getters and setters are special methods used to access and update objects properties.They provide a controlled way to read and modify values.
// ∙ get is used to retrieve the value of a property.
// ∙ set is used to update or modify the property value.
// ∙ Helps in data validation and encapsulation of object properties.


class P {
    constructor(name) {
        this._name = name;
    }

// javaScript getter(the get keyword)
// ∙ getters are automatically called when the property is accessed . 
// ∙ Getters provide controlled access to object properties.
    get name() {
        return this._name;
    }

// The set keyword(): In javaScript, the setter is the method that is used for setting the value of the property with the help of the set keyword.
// ∙ Setters provide controlled updates to objects properties. 
// ∙ Setters provide a way to control how data is stored by using internal variables, keeping the object's state secure.
    set name(newName) {
        this._name = newName;
    }
}

const res = new P('Anjali');
console.log(res.name);    // here we are using the get method 
res.name = "komal";    // here we are using the set method 
console.log(res.name);


// Getter Vs Regular Function
// In JavaScript, the getter and the regular functions both are used for the accessing the object properties but in the different ways. Getters allow properties to be accessed like regular object attributes while still executing logic in the background. On the other hand, regular functions require explicit method calls and do not provide direct property-like access.
/* 
Getter (get)                                 Regular Function            

Accessed like a property (obj.prop)        Called explicitly (obj.method())

Improves readability & simplicity           Requires () which makes it look like a method call

Can restrict direct access to properties    Properties can be easily accessed
 */

// Getters and Setter with classes: getters and setters are commonly used in ES6 classes to control access to private properties.
class R {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    get a() {
        return this.width * this.height;
    }

    set a(value) {
        console.log("Area cannot be set directly.");
    }
}

const rect = new R(10, 5);
console.log(rect.a);
rect.a = 60;
// The getter computes the area dynamically, and the setter prevents modification, enforcing encapsulation.


// Using Getters and Setters with Private Fields: with ES2020, javaScript introduced private filds( [refix_ is just a convention; # makes it truly private).
class B {
    #balance; // Private property

    constructor(balance) {
        this.#balance = balance;
    }

    get balance() {
        return this.#balance;
    }

    set balance(amount) {
        if (amount < 0) {
            console.log("Balance cannot be negative!");
        } else {
            this.#balance = amount;
        }
    }
}

const acc = new B(1000);
console.log(acc.balance);
acc.balance = -500;  // "Balance cannot be negative!"

// Using Object.defineProperty() for Accessors: the Object.defineProperty() method can define getters and setters dynamically.

const u = { name: "Anjali" };  // object 

Object.defineProperty(u, "greeting", {
    get: function () {
        return `Hello, ${this.name}!`;
    },
    set: function (newName) {
        this.name = newName;
    }
});

console.log(u.greeting);
u.greeting = "Ayushi";
console.log(u.greeting);