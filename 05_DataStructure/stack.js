// a stack is a linear data Structure that allows operations to be performed at one end. called the top, The tow primary operations are: 
// It is the fundamental data structure in the computer science that follows the Last in, First out(LIFO) principle.
// 1. Push: Adds an element to the top of the stack
// 2. Pop: Removes and returns the top element from the stack.
// Time complexity of the operation is O(1) or Time constant . 

// stacks are widely used in various applications, such as function call management, undo mechanisms, and parsing expressions.

let stack2 = [];

// 2. The "Push" Operation // Adding elements to the top of the stack2
stack2.push('A'); // stack2 is now: ['A']
stack2.push('B'); // stack2 is now: ['A', 'B']

console.log("Pushing 'C' onto the stack2...");
stack2.push('C'); // stack2 is now: ['A', 'B', 'C']

console.log("Current stack2:", stack2); 
console.log("Top of the stack2 is:", stack2[stack2.length - 1]); // Outputs 'C'

console.log("-----------------------------------");

// 3. The "Pop" Operation // Removing the top element from the stack2
console.log("Popping the top element...");
let poppedElement = stack2.pop(); // Removes 'C' and stores it


console.log("Popped element:", poppedElement); // Outputs 'C'
console.log("stack2 after pop:", stack2);        // stack2 is now back to: ['A', 'B']
console.log("New Top of the stack2 is:", stack2[stack2.length - 1]); // Outputs 'B'

/* Extreme Conditions in a stack2
1. stack2 Underflow:

Occurs when you try to perform a pop or peek operation on an empty stack2.
Handling: Check if the stack2 is empty before performing these operations.
2. stack2 Overflow:

Occurs when you try to push an element into a stack that has reached its maximum capacity (in languages or implementations where the stack size is fixed).
Handling: Check if the stack is full before performing a push operation. */
class Stack {
    constructor() { this.items = []; }

    push(element) { this.items.push(element); }

    pop() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items[this.items.length - 1];
    }

    isEmpty() { return this.items.length === 0; }

    size() { return this.items.length; }

    print() { console.log(this.items); }
}
// Example Usage
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack.peek()); 
console.log(stack.pop());    
console.log(stack.size());   
console.log(stack.isEmpty());
stack.print();

// Node class representing each element in the stack
class Node {
    constructor(value)
    {
        this.value = value;
        this.next = null;
    }
}

// Stack1 class using a Linked List
class Stack1 {
    constructor()
    {
        this.top = null;
        this.size = 0;
    }

    // Push operation
    push(value)
    {
        const newNode = new Node(value);
        newNode.next = this.top;
        this.top = newNode;
        this.size++;
    }

    // Pop operation
    pop()
    {
        if (this.isEmpty()) {
            console.log("Stack1 is empty!");
            return null;
        }
        const poppedValue = this.top.value;
        this.top = this.top.next;
        this.size--;
        return poppedValue;
    }

    // Peek operation
    peek()
    {
        return this.isEmpty() ? null : this.top.value;
    }

    // Check if the stack1 is empty
    isEmpty() { return this.size === 0; }

    // Returns the size of the stack1
    getSize() { return this.size; }

    // Print stack1 elements
    printStack()
    {
        let current = this.top;
        let stackValues = [];
        while (current) {
            stackValues.push(current.value);
            current = current.next;
        }
        console.log("Stack1:", stackValues.join(" -> "));
    }
}

// Example Usage
const stack1 = new Stack1();
stack1.push(10);
stack1.push(20);
stack1.push(30);
stack1.printStack();
console.log("Top Element:", stack1.peek());
console.log("Popped Element:", stack1.pop());
stack1.printStack();