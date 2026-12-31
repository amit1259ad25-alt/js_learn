// A generator function is a special kind of function that can pause its execution and resume later. It  is defined using the function* syntax and controls execution using the yeild keyword.
// ∙ Generator functions return an iterator object. 
// ∙ The yield keyword pause execution and returns a value.
// ∙ Execution resumes from the last yeild when the generator is called again.

function* generate() {
    yield 'Hello';
    yield 'World';
    return 'Done';
}

const generator = generate();

console.log(generator.next());      //   {'value": "Hello", "done": false}
console.log(generator.next());      //   {"value": "World", "done": false}
console.log(generator.next());      //   {"value": "Done","done": true}
console.log(generator.next());      //   {"done": true}

//  ∙ The next() method is used to resume execution and retrieve the next value.
//  ∙ The done property indicates whether the generator has finished executing.

/* Working of Generators

Generators work by implementing the iterator protocol. When a generator function is called, it does not execute its body immediately. Instead, it returns a special iterator object called a generator object. This object can be used to control the execution of the generator.

1. Execution Control: The next() method resumes execution of the generator function until the next yield is encountered. It returns an object with two properties:

∙ value: The yielded value.
∙ done: A boolean indicating if the generator has completed execution.

2. State Preservation: Each call to next() resumes the function from where it was last paused, retaining the function’s state.

3. Termination: When the generator completes execution, the done property of the returned object becomes true.
 */

// Features of Generators: 

// ∙ Pause and Resume: Generators allow pausing function execution using yield and resuming it with the next() method.
// ∙ Iterable Interface: They return an iterator that conforms to the iterable protocol.
// ∙ Asynchronous support: Ideal for working with asynchronous tasks using for-await-of loops. 


// Use cases of Generators: 
// 1. Custon Iterators: Generators simplify the creation of custon iterators, making it easy to generate sequence of values.
function* fibonacci(limit) {
    let [prev, current] = [0, 1]; // This uses array destructuring to assign variables cleanly in one go. It sets prev = 0 and current = 1 . These are the starting numbers of the Fibonacci sequence.
    while (limit--) {
        yield current;   // These are the starting numbers of the Fibonacci sequence.
        [prev, current] = [current, prev + current];
    }
}
const fib = fibonacci(5);
console.log([...fib]);    // [...fib] (The Spread Operator): Because generators have an inbuilt iterator, the spread operator (...) can automatically exhaust the generator step-by-step. It captures every single yield value one-by-one and packs them directly into a fresh JavaScript array.


// Asynchronous Programming: Generators, in combination with libraries like co or with async/await syntax, help manage asynchronous flows

function* asyncTask() {
    console.log('Task 1');
    yield new Promise(resolve => 
        setTimeout(() =>
        resolve('Task 2'),1000));
    console.log("Task 3");
}
const task = asyncTask();
task.next().value.then(console.log);
task.next();


// Infinite Sequences: Generators can create infinite sequences that only compute values on demand.
function* infiniteSeq() {
    let i = 0;
    while (true) {
        yield i++;
    }
}
const sequence = infiniteSeq();
console.log(sequence.next().value); 
console.log(sequence.next().value); 
console.log(sequence.next().value);
//   output:  task1
//            task3
//            task2 

/* Advantages of Generator Functions
Lazy Evaluation: Values are computed only when needed, improving performance for large or infinite sequences.
Readable Asynchronous Code: Generators can make asynchronous workflows look synchronous, simplifying complex code.
Modularity: Encapsulate logic for producing sequences or iterating over data within a generator.
Customizable Iterators: Generators allow creating iterators without implementing the entire iterable protocol manually. */

/* Limitations of Generator Functions
Complexity: Understanding and debugging generator-based code can be challenging for beginners.
Not Fully Asynchronous: While useful, generators alone are not a replacement for promises or async/await in handling asynchronous programming.
 */