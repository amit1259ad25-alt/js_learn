// A JavaScript Map holds key-value pairs and similar to Hash Map or Dictionary in other languages. Preserves the original insertion order. Supports any type, including objects and primitives, as keys or values. This feature allows for efficient data retrieval and manipulation.

// empty map
let map =new Map();

// initialized map 
let anotherMap = new Map([
    ['name', 'GFG'],
    ['age', 12],
    ['city', 'Noida']
]);
console.log(anotherMap); // output: Map(3) { 'name' => 'GFG', 'age' => 12, 'city' => 'Noida' }

// Creating a Map: Map() constructor allows two ways to create a Map in JavaScript.   
//  ∙ passing an array to the new Map().

const a = new Map([["name",3],["a","is a dictianary"]])
console.log(a);

//  ∙ create a Map and use Map.set()

// creating a new map(); 
const myMap1 = new Map();
myMap1.set("name","amit");
myMap1.set("age",12);
myMap1.set(1, "one");


//todo   Properties of javaScript Map
// ∙ set(key,val): set() adds or updates an element with a specified key and value.
// ∙ get(key): get() returns the value associated with the specified key.
// ∙ has(key): has(), retursn a boolean indicationg whether an element with the specified key exists .
// ∙ delete(key): delete() removes the element with the specified key.
// . clear(): claar(), removes all the elements from the Map.
// ∙ size: size, returns the number of key-value pairs in the Map.

// Create a new Map
const myMap = new Map();

// 1. set(key, value)
myMap.set('name', 'GFG');
myMap.set('age', 25);
myMap.set(1, 'One'); 

console.log(myMap);


// 2. get(key)
console.log(myMap.get('name')); 
console.log(myMap.get('age')); 
console.log(myMap.get(1)); 
console.log(myMap.get('invalidKey'));  // output: undefined 

// 3. has(key)
console.log(myMap.has('name'));
console.log(myMap.has('address')); 
console.log(myMap.has(1)); 

// 4. delete(key)
myMap.delete('age');
console.log(myMap.has('age')); 
console.log(myMap);

// 5. clear()
myMap.clear();
console.log(myMap); // Output: Map {}

console.log(myMap.size); 

myMap.set('a', 1);
myMap.set('b', 2);
console.log(myMap.size); 
console.log(myMap);

/* Advantages of Using Maps
Key order: Maps remember the insertion order of the keys.
Performance: Inserting and retrieving elements from a Map are generally faster than objects, especially when the number of elements is large.
Any type of key: Unlike objects, Map keys can be of any data type, including functions, objects, and primitive types. */


//todo  hashing . 