// JavaScript Promise Chaining: promise chaining allows you to execute a series of asynchronous operations in sequence. It is a powerful feature of JavaScript promises that helps you manage multiple operations. making your code more readable and easier to maintain.
// ∙ Allows multiple asynchronous operations to run in sequence.
// ∙ Reduces callback hell by eliminating deeply nested functions.
// ∙ Each then() returns a new promise, allowing further chaining.
// ∙ Error handling is easier with a single .catch() for the entire chain.

function task(message) {
    return new Promise(resolve => {
    console.log(message);
    resolve();
});
}
task('Task 1 completed')
    .then(() => task('Task 2 completed'))
    .then(() => task('Task 3 completed'))
    .catch(err => console.error(err));

/*
 ∙  task(): Returns a resolved Promise that immediately logs the message, without using setTimeout.
 ∙ .then(): Ensures each task runs after the previous Promise completes, maintaining execution order.
 ∙ The tasks execute sequentially, printing: Task 1 completed → Task 2 completed → Task 3 completed.
 ∙ Linking Promises step by step using .then() is known as Promise Chaining. 
*/

// Error Handling: Error handling in Promise Chaining provides a structured way to catch and manage errors that occur at any sted in a chain, ensuring failures are handled gracefully without breaking the entire asyncronous flow.
Promise.resolve(5)
    .then((num) => {
        console.log(`Value: ${num}`);
        throw new Error("Something went wrong!");
    })
    .then((num) => {
        console.log(`This won't run`);
    })
    .catch((error) => {
        console.error(`Error: ${error.message}`);
    });

// Chaining Dependent Tasks: chaining with Dependent tasks refers to executing asynchronous operations in sequence where each .then() depends on the result of the previous Promise, ensuring correct order and data flow between tasks.
function fetchUser(userId) {
    return Promise.resolve({ id: userId, name: "GFG" });
}

function fetchOrders(user) {
    return Promise.resolve([{ orderId: 1, userId: user.id }]);
}

fetchUser(101)
    .then((user) => {
        console.log(`User: ${user.name}`);
        return fetchOrders(user);
    })
    .then((orders) => {
        console.log(`Orders: ${orders.length}`);
    })
    .catch((error) => console.error(error));

// Parallel and Sequential Tasks in a Chain: you can combine Promise.all() with chaining for efficient execution.
Promise.all([
    Promise.resolve("Task 1 done"),
    Promise.resolve("Task 2 done")
])
    .then(([result1, result2]) => {
        console.log(result1, result2);
        return Promise.resolve("Final Task done");
    })
    .then((finalResult) => console.log(finalResult))
    .catch((error) => console.error(error));

// Nested Promises: in javaScript, promises are used to handle asynchronous operations, allowing you to attach callback functions that execute when the operation is completed or fails.
Promise.all([
    Promise.resolve("Task 1 done"),
    Promise.resolve("Task 2 done")
])
    .then(([result1, result2]) => {
        console.log(result1, result2);

        return Promise.resolve("Final Task done");
    })
    .then((finalResult) => console.log(finalResult))
    .catch((error) => console.error(error));

/* Benefits of Promise Chaining
Cleaner Code: Eliminates callback nesting, making asynchronous code more readable and maintainable.
Sequential Execution: Executes asynchronous tasks in a fixed order, making it suitable for dependent operations.
Centralized Error Handling: A single .catch() handles errors across the entire chain, while .finally() ensures cleanup tasks always run.
Efficient Data Flow: Passes results between promises, simplifying step-by-step workflows and data processing. */