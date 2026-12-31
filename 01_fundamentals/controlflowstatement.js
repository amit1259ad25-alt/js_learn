// Control flow statements in JavaScript control the order in which code is executed. These statements allow you to make decisions, repeat tasks, and jump between parts of a program based on specific conditions.

// if...else statement: The if...else statement  provides an altenate block of code execute if  the condition is false.
// syntax:  if(condition) { --condition is true --}else { -- codition is false --}
 const score = 40;
if (score >= 50) {
    console.log("You passed.");
} else {
    console.log("You failed.");
} 
// switch statement: the switch statement evaluates an expression and executesa block of code based on matching cases. It provides an alternative to long if-else chain.
const day = "Monday";
switch (day) {
    case "Monday":
        console.log("Start of the week.");
        break;
    case "Friday":
        console.log("End of the workweek.");
        break;
    default:
        console.log("It's a regular day.");
}
// javascript looping statements: Looping statements are used to execute a block of code repeatedly based on a condition.

// for loop: 
for (let i = 1; i <= 3; i++) {
    console.log(i);
}
// while loop: 
let j = 1;
while (j <= 3) {
    console.log(i);
    i++;
}
// do-while loop: 
let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 3);
