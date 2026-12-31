// JavaScript Promises make handling asynchronous operations like API calls, file loading, or time delays easier. Think of a promise as a placeholder for a value that will be available in the future. It can be un one of threee states.
// ∙ Pending: The task is in the initial state.
// ∙ Fulfilled: The task was completed successfully, and the result is available.
// ∙ Rejected: The task failed, and an error is provided.

let checkEven = new Promise((resolve, reject) => {  // Note: The "resolve" and "reject" are not keywords. You can use any name that you want to give to a function. 
    let number = 4;
    if (number % 2 === 0) resolve("The number is even!");
    else reject("The number is odd!");
});
checkEven
    .then((message) => console.log(message)) // On success
    .catch((error) => console.error(error)); // On failure

/*
syntax: 

    let promise = new Promise((resolve, reject) => {
    // Perform async operation
    if (operationSuccessful) {
        resolve("Task successful");
    } else {
        reject("Task failed");
    }
}); 
*/

// Let's See Advanced Promise Methods and Patterns for Effective Async Handling
// 1. Promise.all() Method : waits for all promises to reslove and return their results as an array. If any promise is rejected, it immediately rejects.
Promise.all([
    Promise.resolve("Task 1 completed"),
    Promise.resolve("Task 2 completed"),
    Promise.reject("Task 3 failed")
])
    .then((results) => console.log(results))
    .catch((error) => console.error(error));

// 2. Promise.allSettled() method: waits for all promises to settle (fulfilled or rejected) and returns results.

Promise.allSettled([
    Promise.resolve("Task 1 completed"),
    Promise.reject("Task 2 failed"),
    Promise.resolve("Task 3 completed")
])
    .then((results) => console.log(results));

// 3. Promise.race() Method
// Promise.race() Method resolves or rejects as soon as the first promise settles.

Promise.race([
    new Promise((resolve) =>
        setTimeout(() =>
            resolve("Task 1 finished"), 1000)),
    new Promise((resolve) =>
        setTimeout(() =>
            resolve("Task 2 finished"), 500)),
])
    .then((result) => console.log(result))
    .catch(err => console.error(err));

// 4. Promise.any() method: Promise.any() method resolves with the first fulfilled promise. If all are rejected, it rejects with an AggregateError.
Promise.any([
    Promise.reject("Task 1 failed"),
    Promise.resolve("Task 2 completed"),
    Promise.resolve("Task 3 completed")
])
    .then((result) => console.log(result))
    .catch((error) => console.error(error));

// 5. Promise.resolve() method: Promise.resolve() method returns a promise that resolves with the given value.
Promise.resolve("Immediate success")
    .then((value) => console.log(value));

// 6. Promise.reject() method: promise.reject() method returns a promise that immediately rejects with a given reason.
Promise.reject("Immediate failure")
    .catch((error) => console.error(error));

// 7. Promise.finally() method: runs a cleanup or final code blocak regardless of the promise's result (fulfilled or rejected).
Promise.resolve("Task completed")
    .then((result) => console.log(result))
    .catch((error) => console.error(error))
    .finally(() => console.log("Cleanup completed"));

// Chaining with promise.prototype.then() method: allows sequential execution of promises, parsing results to the next.then() method.
Promise.resolve(5)
    .then((value) => value * 2) // Multiplies by 2
    .then((value) => value + 3) // Adds 3
    .then((finalValue) => console.log(finalValue)); // Logs: 13

// 9. Sequential Execution with Array.prototype.reduce()
let tasks = [1, 2, 3];
tasks.reduce((prevPromise, current) => {
    return prevPromise.then(() => {
        return new Promise((resolve) => {
            console.log(`Processing task ${current}`);
            setTimeout(resolve, 500); // Simulate async task
        });
    });
}, Promise.resolve());

// 10. Dynamic Promise creation: creating and resolvind promises dynamically for runtime-based decisions.
function asyncTask(taskName) {
    return new Promise((resolve) => {
        setTimeout(() => 
            resolve(`${taskName} completed`), 1000);
    });
}
asyncTask("Download File").then((result) => 
    console.log(result));

// 11. Timeout Handling with Promise.race() method: using promise.race() method to set a timeout for a task .
let fetchData = new Promise((resolve) =>
    setTimeout(() =>
        resolve("Data loaded"), 3000));
let timeout = new Promise((_, reject) =>
    setTimeout(() =>
        reject("Timeout!"), 2000));
Promise.race([fetchData, timeout])
    .then((result) =>
        console.log(result))
    .catch((error) =>
        console.error(error));

// 12. Handling Multiple failures with promise.allSettled() method: works when you need to process all results, even if some promises fail.
Promise.allSettled([
    Promise.resolve("Task 1 done"),
    Promise.reject("Task 2 failed"),
    Promise.resolve("Task 3 done")
])
    .then((results) => console.log(results));

// 13. Combining promises with paralled and Sequential execution: run some promises in paralled, then process their results sequentially.
Promise.all([
    new Promise((resolve) =>
        setTimeout(() =>
            resolve("Task A done"), 1000)),
    new Promise((resolve) =>
        setTimeout(() =>
            resolve("Task B done"), 500))
])
    .then(([resultA, resultB]) => {
        console.log(resultA, resultB);
        return new Promise((resolve) =>
            setTimeout(() => resolve("Final Task done"), 700));
    })
    .then((finalResult) =>
        console.log(finalResult));

// wrapping callback into promises: convert callback-based async functions into promises.
function loadData(callback) {
    setTimeout(() => 
        callback("Data loaded"), 1000);
}
function promisifiedLoadData() {
    return new Promise((resolve) => {
        loadData((result) => 
            resolve(result));
    });
}
promisifiedLoadData().then((data) => 
    console.log(data));

/* Benefits of Promises
Avoid Callback Hell: Promises organize asynchronous code more neatly than nested callbacks.
Error Handling: Errors can be caught in one place using .catch() Method.
Chaining: Perform tasks sequentially with .then() Method.
 */