// Data Abstraction can be defined a the conceopt of hiding the inner complex working of an object and exposing onle the essential features to the user.
// ∙ Hiding Complexity: Implementation is hidden, it shows onle the necessary details.
// ∙ Modularity: code is organized in a reusable form, which improves maintainbility and readability.
// ∙ Security: Important data cannot be directly accessed, they are hidden.
// ∙ Reusability: The code can be resused across different applications.

// In javaScript, abstraction is often achieved through functions, classes, and modules that encapsulate behaviour and exposed only the necessary parts to the outside world.
class CoffeeMachine {
    makeCoffee() {
        this.#boilWater();
        this.#brewCoffee();

        console.log("Coffee is ready!");
    }

    #boilWater() {
        console.log("Boiling water...");
    }

    #brewCoffee() {
        console.log("Brewing coffee...");
    }
}

const coffee = new CoffeeMachine();
coffee.makeCoffee();

// using Functions: functions are one of the most simple ways to introduce abstraction in JavaScript. they allos you to wrap complex logic into a reusable block of code, exposing only the function name and parameters.
function a(radius) {
    return Math.PI * radius * radius;
}
console.log(a(5));

// using objects and Methods: Classes and objects provide a more structure way to achieve abstraction by bundling related properties amd methods into a single unit.
const car = {
    brand: "Toyota",
    start: function() {
        console.log("Car started");
    }
};

car.start();

// using classes: classes provide a structured way to achieve abstraction by exposing only the required methods while hiding internal implementation details from the user.
class CoffeeMachine1 {
    makeCoffee() {
        this.#boilWater();
        this.#brewCoffee();

        console.log("Coffee is ready!");
    }

    #boilWater() {
        console.log("Boiling water...");
    }

    #brewCoffee() {
        console.log("Brewing coffee...");
    }
}

const coffee1 = new CoffeeMachine1();
coffee1.makeCoffee();
/* Use Cases of Abstraction
API Development: Abstraction can be used to create the APIs where the only necessary functionality is exposed and internal logic is hidden.
Database Operations: Database interactions are abstracted using Object-Relational Mapping (ORM) frameworks, so developers work with high-level models instead of raw SQL queries.
Middleware in Web Servers: Web servers use middleware functions to abstract authentication, logging, and error handling.
Security and Encryption: Sensitive operations like password hashing and encryption are abstracted into reusable functions, preventing direct manipulation of security mechanisms.
Benefits of Abstraction in JavaScript
Better Code Quality: Your code will be simpler and easier to read.
No Repeated Code: You’ll store shared logic in one place instead of copying it everywhere.
Easier Updates: Changing one piece of logic won’t break other parts of the application.
Team-Friendly: Developers can work on different parts without needing to know every detail of the codebase. */