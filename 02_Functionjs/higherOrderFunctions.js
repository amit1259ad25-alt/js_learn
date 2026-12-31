// A higher function is a function that does one of the following: 
// ∙ Takes another function as an argument.
// ∙ Returns another function as its result.
function fun() {
    console.log("Hello, World!");
}
function fun2(action) {
    action();
    action();
}

fun2(fun);
// output: Hello, World! 
//         Hello, World! 

//! Popular Higher Order Functions in JavaScript: 
//?   1. map    2. filter   3. reduce   4.forEach   5. find    6. some   7. every 


// 1. map function is use to transform an arrray by applying a callback function to each element. It returns a new array. It skips the empty elements and does not modify the original array.
//  Time complexity: O(n)  
const n = [1, 2, 3, 4, 5, 6];
const square = n.map((num) => num * num);
console.log(square);   // Output: [1, 4, 9, 16, 25, 36]


let a = [2, 5, 6, 3, 8, 9];

let res = a.map(function (val, index) {
    return { key: index, value: val * val };
})

console.log(res)  //  [{"key":0,"value":4},{"key":1,"value":25},{"key":2,"value":36},{"key":3,"value":9},{"key":4,"value":64},{"key":5,"value":81}]
 
// This example concatenates the character 'A' to each character of the string. 

let s = "Geeks";

let res1 = Array.prototype.map.call(s, function (item) {
    // call(s, ...): The .call() method allows you to "borrow" a method from one object type (Array) and use it on a completely different object (s, which is a string). By passing s as the first argument, JavaScript tells map() to treat the characters of the string as if they were elements in an array.
    return item + 'A';
})

console.log(res1)  // Output:  [ 'GA', 'eA', 'eA', 'kA', 'sA' ]


// passing a method as parameter to map() 
const a1 = ['10', '20', '30'];
const b = a1.map(s => parseInt(s));

console.log(b);

// 2. filter: The filter function is used to create a new array containing elements that satisft a given condition.
// syntax: array.filter(callback(element. index(optional), arr(optional)), thisValue(optional))
// Time Complexity: O(n)   
const n1 = [1,2,3,4,5];
const even = n.filter((num) => num % 2 === 0); 
console.log(even);  // Output: [ 2, 4, 6]  

// 3. reduce() : The reduce function accumulates array elements into a single value based on a callback function.

const n2 = [1, 2, 3, 4, 5];
const sum = n2.reduce((acc, curr) => acc + curr, 0);    // 0 is the initial value of the acc.
console.log(sum);  // Output: 15

// 4. forEach : The forEach fuction executes a provided function one for each array element.
// syntax: array.forEach(callback(element, index, arr), thisArg);
/*
 No Break or Continue: Unlike for loops, you cannot break the forEach() loop or use continue to skip to the next iteration. It will always iterate over all elements.
No Return Value: The forEach() loop does not return a new array, it returns undefined.
Asynchronous Issues: The forEach() loop does not handle asynchronous operations well. If you need to perform asynchronous operations, consider using for...of with async/await or Promise.all.
*/
const n3 = [1,2,3,4,5];
n3.forEach((num) => console.log(num*2));
// Output:  2 \n  4  \n 6  \n 8  \n 10 

// 5. find: The find function returns the first element in the arrya that satisfies a given conditon. 
const n4 = [1, 2, 3, 4, 5];
const fEven = n4.find((num) => num % 2 === 0);
console.log(fEven);   // Output: 2

// 6. some: The some function checks if at least one array element satisfies a condition.
const check = n4.some((num) => num % 2 === 0);
console.log(check);   // Output: true. 

// 7. every() : The every fuction checks if all array elements satify a condition.
const check2 = n4.every((num) => num %2 == 0)
console.log(check2);         // Output : false 


//TODO:   Adavanced techniques with the higher order function: 
//?   1. function composition  2. currying  3. Memoization  

//#  1. Function composition: function composition is the process of combining multiple functions to create a new function, The composed function applies multiple operations in sequence. 
function add(x) {
    return x + 2;
}
function mul(x) {
    return x * 3;
}
// composite function 
function compose(f, g) {
    return function(x) {
        return f(g(x));
  };
}
var res2 = compose(add, mul)(4);
console.log(res2);    // Outpit: 14    ( 4*3 +2 )

// 2. Currying transforms a function that takes multiple arguments into a series of function that each take one argument. This allows partial application of the function.
function mul(x) {
    return function(y) {
        return x * y;
  };
}
var mulFn = mul(2);
console.log(mulFn(5));   // Output:  10 
// we have covered it vividly in the closure.js so refer to it.


// 3. Memoization is a technique where function results are cached so that repeated calles with th same arguments returns faster . This is particulary useful for expensive function calls.
function memoize(func) {
    var cache = {};   // cache variable store the passed argument as a key-value pair and if the same argument is passed it returns the stored output instanstaneously without the hard math work inside the function. 
    return function (arg) {
        if (arg in cache) {
            return cache[arg];
        } else {
            var res = func(arg);
            cache[arg] = res;
            return res;
        }
    };
}
function slow(num) {
    console.log("Computing...");
    return num * 2;
}

var fast = memoize(slow);   // mwmoizing the slow function . 
console.log(fast(5)); // Computing... 10
console.log(fast(5)); // 10 (cached)  

// Advance caching: implement a cache size limit, an expiration timer, and an LRU(least recently used caaching) strategy all together,  
function advancedMemoize(func, options = {}) {
    // 1. Set fallback configuration defaults
    const maxSize = options.maxSize || 100; // Cap cache size
    const ttl = options.ttl || 60000;       // ttl or Expiration time in milliseconds (e.g., 1 minute)
    
    // Using a Map instead of {} to automatically track key insertion order a cache size limit, an expiration timer, and an LRU strategy all together, 
    const cache = new Map();

    return function(...args) {
        // Create a reliable string key for functions with multiple arguments
        const key = JSON.stringify(args);
        const now = Date.now();

        // 2. Check if key exists in cache
        if (cache.has(key)) {
            const cachedRecord = cache.get(key);

            // 3. Expiration Timer Check (TTL)
            if (now - cachedRecord.timestamp < ttl) {
                // LRU update: Delete and re-set item so it jumps to the "newest" end of the Map
                cache.delete(key);
                cache.set(key, cachedRecord);
                
                return cachedRecord.value; // Cache Hit!
            } else {
                // Key expired: Evict it explicitly
                cache.delete(key);
            }
        }

        // 4. Cache Miss: Execute the expensive function
        const res = func(...args);

        // 5. Cache Size Limit & LRU Eviction Check
        if (cache.size >= maxSize) {
            // Map.keys().next().value extracts the OLDEST inserted element in the Map
            const oldestKey = cache.keys().next().value;
            cache.delete(oldldestKey); // Evict the least recently used item
        }

        // 6. Save the new result along with a timestamp
        cache.set(key, {
            value: res,
            timestamp: now
        });

        return res;
    };
}




