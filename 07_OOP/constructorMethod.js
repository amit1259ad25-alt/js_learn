// A constructor in javaScript is a special function ussed to create and initialize objects. It defines how an object's properties are set when a new instance is created. Constructors make object creation more efficient and structured.

// Built-in constructor: Built-in constructors are predefined functions in JavaScript that helps us to create instances of native objects.
// example: here, array() and Date() are built-in constructors that create an array and a date objects, respectively.
const myArray = new Array(1,2,3);
console.log(myArray);

const myDate = new Date();
console.log(myDate);

// creating custom constructors: customs constructors allows us to define out own objects types with specific properties and methods. They can also be written using JavaScript Constructor method patterns like default parameter value and prototype-based methods.

function Book(title, author){
    this.title = title; 
    this.author =author;
    this.read =  function() { 
     return `reading ${this.title} book by ${this.author}`;
    };
}
const book1 = new Book('1984','George Orwell')
console.log(book1);   // Book { title: '1984', author: 'George Orwell, read: [function anonymous]}
console.log(book1.read());    // reading 1984 book by George Orwell


/* 
 ∙ Constructor Functions: Use new to create an object and set this to the new object. They are typically used for creating instances of a particular type.
 ∙ Factory Functions: Return an object directly without using new. They provide greater flexibility and don't require the new keyword.
*/

// Common mistakes with constructors: common mistakes that developers often make when working with constructors: 
// ∙ forgetting the new keyword
// ∙ Misplacing methods inside the constructor: instead add methods to the prototypes of the construtor.
// ∙ Incorrect use of Arrow functions as Constructor methods: Arrow functions do not have their own this binding, so using them as methods inside a constructor can lead to unexpeted results.


//  In this example, the getBrand method is defined using an arrow function, so this.brand does not refer to the Car instance. Instead, it refers to the surrounding lexical context, which in this case is likely the global object.
function Car(brand) {
    this.brand = brand;
    this.getBrand = () => {
        return this.brand;
    };
}

const car1 = new Car('Toyota');
console.log(car1.getBrand());