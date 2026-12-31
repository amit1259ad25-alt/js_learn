/* An object in JavaScript is a collection of related data and functionality stored as key–value pairs, where values can be variables or functions (methods).

Objects group related properties and behaviors into a single structure.
JS has primitive and non-primitive types; objects are non-primitive.

const GFG = {
    subject : "programming",
    language : "JavaScript",
}    
 
GFG is an object created using object literal syntax.
 ∙ subject is a key with the value "programming".
 ∙ language is a key with the value "JavaScript".
 ∙ Each key–value pair represents a property of the GFG object. 

*/  // declaring an object: 
const obj = {"name": "amit",
             "age": 20,
}
console.log(obj);    // { name: 'amit', age: 20 }

  // OBJECT FUNCTION: 
   
// Constructor function
function Person(name, age) {
// this keyword: the this keyword insiede a constructor function refers to the newly created object instance, It is uded to initialize the properties and methods of that object.
    this.name = name;   
    // adding variables to the constructor.
    this.age = age;
    // adding a Method to constructor.
    this.sayHello = function() {
        console.log(`My name is ${this.name} and I am ${this.age} years old.`);
    };
}

//Creating Instances with a Constructor
const p1 = new Person("Akash", 30);
const p2 = new Person("Anvesh", 25);

// using dot(.) operator to access the properties of the objects 
p1.sayHello();
p2.sayHello();

// using square bracket to access the properties of the objects .
console.log(p1["name"]);   //   Akash 

// Adding/Removing new properties to the objects : 

/* 
 ∙For adding any property, one could either use object_name.property_name = value (or) object_name["property_name"] = value .
*/

 // adding with dot(.) operator.
p1.profession = "student";
 // adding with square bracket ([]) operator.
p1["id"] = "F235";
 // 
console.log(p1)
/*  Output:  
Person {
  name: 'Akash',
  age: 30,
  sayHello: [Function (anonymous)],
  profession: 'student',
*/
//  ∙For deleting any property, one could easily use delete object_name.property_name (or)  delete object_name["property_name"]. */

// removing properties usig dot notation
delete p1.name;
console.log(p1);
/* Person {
  age: 30,
  sayHello: [Function (anonymous)],
  profession: 'student',
  id: 'F235'
} */

// using the square bracket . 
delete p1["id"] ;
console.log(p1);
/* Person {
  age: 30,
  sayHello: [Function (anonymous)],
  profession: 'student'
} */

// 2. using object.assign() Method: the approach involves using Object.assign() to merge properties from one object into another, facilitation property addition. To remove properties, a new object is created using the spread operator.

// additional information to be added
const additionalInfo = {
    city: 'Noida',
    occupation: 'Engineer',
}
// adding properties using object.assign()
Object.assign(p1, additionalInfo);
console.log("after adding properties:");
console.log(p1);  
/* 
Person {
  name: 'Akash',
  age: 30,
  sayHello: [Function (anonymous)],
  profession: 'student',
  id: 'F235',
  city: 'Noida',
  occupation: 'Engineer'
}      */

// removing the properties using the Object.assign()

// (Cretes a new object without specified properties)
const { age, occupation, ...newP}  = Object.assign({}, p1);  // age and occupation propeties are removed from the newP object 
console.log("after removing properties:" );
console.log(newP);   // In this age and occupation prperties are not there. 
console.log(p1);  // In this age and occupation properties are there . 

// 3. Using Object.defineProperty() and Object.defineProperties(): using Object.defineProperty() and Object.defineProperties() provides fine-grained control ove property addition and removal, and it allows us to create a new object with desired properties selectively .

let person1 ={ name: "rohan", 
    age : 20,
};

// Adding a property using Object.defineProperty() 
Object.defineProperty(person1, "city", {value: 'noida',
    writable: true,
    enumerable: true,
    configurable: true, } 
);
console.log("after adding a property");
console.log(person1);   // { name: 'rohan', age1: 20, city: 'noida' }

// removing properties using object.defineProperties()
// (creates a new object without specified properties) 
const { age2, ...newPerson} = Object.defineProperties({},{
name: {
     value: person1.name, writable: true, enumerable: true 
    },
});
console.log("after removing properties: ");
console.log(newPerson)   // { name: 'rohan' }


// 4. Using spread Operator (...)
/* In this approach we use the spread operator (ES6) to add properties from one object to another, facilitating property addition. To remove properties, a new object is created selectively excluding specified properties. */

let user = {
    name: "amit",
    age4: 20,
};

// Adding propeties using the spread operator.
const additionalData = {
    city: "waidhan",
    occupation: "doctor", 
};
user = {...user,...additionalData};
console.log("after adding properties ");
console.log(user);   // { name: 'amit', age: 20, city: 'waidhan', occupation: 'doctor' }


// Removing properties using the spread operator
const  {age4, ...newUser} = user;
console.log("after removing properties");
console.log(newUser);

// 5. Using Object.entries() and Object.fromEntries(): in this approach, Object.entries() is Used to convert an object into an array of key-value pairs. This array can be modified to add or remov properties. and then Object.fromEntries() is used to convert the modifierd array  back into an object.Object.Object

let employee = { name: "sita", age5: 25}

// adding a property: 
const additional_info = {
    city: "deihi",
    occupation: "teacher",
};

// convert to entries and add properties
const updateEntries = [ ...Object.entries(employee), ...Object.entries(additionalInfo)];
// converting back from entries to the object propeties 
const updateEmployee = Object.fromEntries(updateEntries);

console.log('after adding propeties');
console.log(updateEmployee);   // { name: 'sita', age: 25, city: 'Noida', occupation: 'Engineer' }

// removind properties 
const { age5,...newEmployee} = updateEmployee;
// convert back to an object 
const finalPerson = Object.fromEntries(Object.entries(newEmployee).filter((([key])=> key!== 'occupation')))
console.log("after removing propertiess: ");
console.log(finalPerson)   // { name: 'sita', city: 'Noida' }
