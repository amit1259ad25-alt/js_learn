/* 
1. What is Garbage Collection in JavaScript?
Garbage Collection (GC) is an automatic memory management process in JavaScript. The JavaScript engine continuously monitors memory allocations and automatically frees up memory occupied by objects that are no longer needed.
JavaScript relies on a core concept called Reachability:
• Root objects (like global variables, currently executing functions, and their local variables) are inherently reachable.
• Any other object is considered reachable if it can be accessed from the roots by a chain of references.
• If an object becomes completely disconnected from the roots (unreachable), it is flagged as "garbage" and its memory is cleared during the next GC cycle.
      */

// 2. Map vs. WeakMap: The Key Differences
// The primary difference between a regular Map and a WeakMap is how they hold references to their keys, which directly impacts Garbage Collection.

// Regular Map (Strong References)
// A regular Map keeps a strong reference to its keys and values. As long as the Map itself is alive in memory, all of its keys and values are protected from garbage collection—even if you delete all other external references to those keys.

let map = new Map();
let obj = { id: 1 };

map.set(obj, "metadata");
obj = null; // You overwrite the primary reference...

// BUT the object is NOT garbage collected! 
// It is still kept alive inside the map:
console.log(map.size); // Output: 1

// • Memory Leak Risk: If you forget to manually delete keys from a regular Map when you are done with them, they remain in memory forever, causing memory leaks.

// WeakMap (Weak References)
// A WeakMap keeps a weak reference to its keys. A weak reference does not prevent JavaScript from garbage collecting the key object if there are no other strong references pointing to it.
// The keys in a WeakMap can be automatically removed when no longer in use, helping save memory.
// You can't loop through the keys or values in a WeakMap.

let weakMap = new WeakMap();
let obj2 = { id: 1 };

weakMap.set(obj2, "metadata");
obj = null; // You overwrite the primary reference...

// The object is now automatically garbage collected along with its metadata!
// The WeakMap automatically discards this entry.


/*                   Direct Feature Comparison
Feature                  	Map	                                          WeakMap
Key Types	        Can be anything (Objects, primitives               	Must be Objects (or symbols).
                      like strings, numbers, booleans).                 Primitives are forbidden.

GC Reference	Strong (Prevents keys from being garbage collected).	Weak (Allows keys to be garbage collected).
Size & Iteration	Fully iterable. Has .size, .keys(), .        	Not iterable. No .size property or iteration methods exist.
                         values(), .entries(), and .forEach().

Clearing	Has a .clear() method to empty the map.	                Does not have a .clear() method.
 */

/* Why can't you iterate over a WeakMap?
Because garbage collection is non-deterministic (you cannot predict exactly when the engine will clean up memory), the number of elements inside a WeakMap can change at any moment depending on the state of the GC. To prevent unstable, unpredictable code, JavaScript blocks access to the map's contents as a whole. You can only read or write a value if you already hold the reference to its specific key object.


Working of WeakMap
 ∙ In WeakMap, keys are weakly referenced, so they do not prevent garbage collection.
 ∙ Only objects can be used as keys; primitive values are not allowed, while values for the key can be primitive data values.
 ∙ WeakMap is non-iterable, so methods like keys(), values(), and forEach() are unavailable.
 ∙ When a key is garbage collected, its associated value is automatically removed, preventing memory leaks.
 ∙ WeakMap is commonly 
 ∙ There is no direct way to check the size of the weakMap. since the garbage collector may be remove keys at any time, the size is not a reliable property to access.

Practical Use Cases for WeakMap
1. Caching/Memoization with Auto-Cleanup:
If you want to store temporary metadata or computed results about objects (like DOM elements or API user objects), a WeakMap ensures that once the object disappears from your application, the cache is instantly destroyed with it.
2. Private Data Storage:
Enforcing true encapsulation in older JavaScript classes by storing private instance properties inside a closed-scope WeakMap keyed by this.
 

 Functions present in WeakMap

set(key, value): Adds a key-value pair to the WeakMap. The key must be an object.
get(key): Retrieves the value associated with the given key. If the key does not exist, it returns undefined.
has(key): Checks if a specific key exists in the WeakMap. Returns true if the key is present, otherwise false.
delete(key): Removes the specified key and its associated value from the WeakMap. Returns true if the key was successfully removed, otherwise false.
*/
