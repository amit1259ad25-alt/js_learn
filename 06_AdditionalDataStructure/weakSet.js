/* A weakSet in JavaScript is a collection of unique objects where the values are weakly referenced. It works similarly to a Set, but the objects stored in a WaakSet can be garbage-collected when no longer in use.
  ∙ WeakSet is non-iterable, so methods like forEach() are unavailble. 
A WeakSet can only store objects, not primitive values like strings or numbers.
Objects in a WeakSet can be automatically removed when they are no longer referenced elsewhere, helping to manage memory efficiently.  */
// Create a new WeakSet
let weakSet = new WeakSet();

// Create objects to use in the WeakSet
let obj1 = { name: "Pranjal" };
let obj2 = { name: "Pranav" };
weakSet.add(obj1);
weakSet.add(obj2);
// weakSet.delete(obj1)
obj2=null
console.log(weakSet.has(obj1))   // Output: true
console.log(weakSet.has(obj2))   // Output: false 

/* Functions present in WeakSet
add(value): Adds an object to the WeakSet. If the object is not already in the set, it is added.
has(value): Checks if the specified object exists in the WeakSet. Returns true if it exists, otherwise false.
delete(value): Removes the specified object from the WeakSet. Returns true if the object was removed, otherwise false

Advantages of WeakSet
Memory Management: Objects in a WeakSet can be garbage collected when no longer in use, preventing memory leaks.
No Duplicates: A WeakSet only stores unique objects, preventing duplicate entries and ensuring efficient data storage.
Fast Lookups: Checking if an object is in a WeakSet is efficient, with constant time complexity (O(1)).
Automatic Cleanup: When an object is no longer referenced elsewhere, it is automatically removed from the WeakSet, reducing the need for manual cleanup.
Private Data: WeakSet is useful for storing private data, especially for associating metadata with objects without exposing it publicly.*/
