// The JavaScript HTML DOM (Document Object Model) represents the structure of an HTML document as a tree of objects. It allows JavaScript to interact with and modify the content and elements of a webpage dynamically.
                   
    /*                         Document
                                  |
                                 HTML 
                |-----------------|--------------------|
               Head                                   Body
        |--------|------|                      |--------|---------|        
     Meta             Title                   H1                  H2       */

// By using the DOM, JavaScript can access and manipulate HTML elements, attributes, and styles.
// DOM manipulation enables updating the content, structure, or styling of a page without reloading the webpage.

// Features of JavaScript DOM
// ∙ Tree Structure: Represents the HTML document as a hierarchical tree of nodes.
// ∙ Element Access: Provides methods to select elements such as getElementById, getElementsByTagName, and querySelector.
// ∙ Dynamic Manipulation: Allows changing content, attributes, and styles dynamically.
// ∙ Event Handling: Supports handling user interactions like clicks and keyboard events.

<html>
<head></head>

<body>
    <h1 id="demo">This is some text.</h1>
    <button onclick="changeText()">
      Change Text
      </button>

    <script>
        function changeText() {
            let element = document.getElementById("demo");
            element.textContent = "Text changed by JavaScript!";
        },
    </script>
</body>

</html>

/*
 Accessing Elements in the DOM
getElementById()
Retrieves an element by its id.

let heading = document.getElementById("title");
console.log(heading.textContent);


getElementsByClassName()
Returns a collection of elements with a specified class.

let items = document.getElementsByClassName("list-item");
console.log(items[0].textContent);


getElementsByTagName()
Selects elements by their tag name.

let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs.length);


querySelector()
Returns the first element matching a CSS selector.

let firstParagraph = document.querySelector("p");
console.log(firstParagraph.textContent);


querySelectorAll()
Returns all elements matching a CSS selector.

let allParagraphs = document.querySelectorAll("p");
allParagraphs.forEach(p => console.log(p.textContent));


Modifying the DOM

Changing Content
You can modify the content of an element using textContent or innerHTML.

document.getElementById("title").textContent = "New Heading";
document.getElementById("content").innerHTML = "<b>Updated Content</b>";

Changing Attributes
You can modify attributes like src, href, alt, etc.

document.getElementById("myImage").src = "new-image.jpg";

Adding and Removing Elements

Create an element:

let newPara = document.createElement("p");
newPara.textContent = "This is a new paragraph.";
document.body.appendChild(newPara);

Remove an element
let oldPara = document.getElementById("removeMe");
oldPara.remove();

Event Handling in the DOM
JavaScript allows us to handle events such as clicks, keypresses, mouse movements, etc.

Adding an Event Listener
document.getElementById("btn").addEventListener("click", function() { 
   alert("Button Clicked!");
});

Removing an Event Listener
function sayHello() { 
   console.log("Hello!");
}
let btn = document.getElementById("btn");
btn.addEventListener("click", sayHello);
btn.removeEventListener("click", sayHello);
Event Object
The event object provides details about the event.

document.getElementById("inputField").addEventListener("keyup", function(event) {
   console.log("Key pressed: ", event.key);
});
Traversing the DOM
JavaScript provides properties to navigate through the DOM tree.

parentNode: Returns the parent node.
children: Returns all child elements.
firstElementChild / lastElementChild: Returns the first or last child element.
nextElementSibling / previousElementSibling: Returns the next or previous sibling element.
Example:

let parent = document.getElementById("myDiv").parentNode;
console.log(parent.tagName); */






/* Manipulation of DOM Elements
We can manipulate or change the DOM elements by using the following methods:

1. Change the Content of an Element
You can change the content inside an HTML element using JavaScript. The two most common properties for this are innerHTML and textContent:

innerHTML: Allows you to get or set the HTML content inside an element.
textContent: Allows you to get or set the text content inside an element, ignoring any HTML tags.




<body>
    <div id="example1">This is the original content using innerHTML.</div>
    <div id="example2">This is the original text content using textContent.</div>
​
    <button onclick="changeContent()">Change Content</button>
​
    <script>
        // Function to change content
        function changeContent() {
            document.getElementById("example1").innerHTML = 
            "<strong>This is changed using innerHTML!</strong>";
​
            document.getElementById("example2").textContent = 
            "This is changed using textContent!";
        }
    </script>
</body>
innerHTML changes the entire content of an element, including HTML tags. In this case, we replace the content of the first div with bold text using <strong>.
textContent changes only the text inside the element, ignoring any HTML tags. The second div is updated with plain text, without any HTML formatting.
The first div shows "This is the original content using innerHTML."
The second div shows "This is the original text content using textContent."
After clicking the "Change Content" button.
The first div will display "This is changed using innerHTML!" with bold text.
The second div will display "This is changed using textContent!" with plain text.
2. Manipulate the Class Attribute
You can add, remove, or toggle classes on an element using JavaScript. This is helpful for styling or applying animations.

classList.add(): Adds a class to an element.
classList.remove(): Removes a class from an element.
classList.toggle(): Toggles a class (adds it if it's not present, removes it if it is).




<html>
<head>
    <style>
        .highlight {
            color: red;
            font-weight: bold;
        }
        .bold {
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div id="example" class="bold">This is a text element with the "bold" class.</div>
​
    <button onclick="addClass()">Add 'highlight' Class</button>
    <button onclick="removeClass()">Remove 'bold' Class</button>
    <button onclick="toggleClass()">Toggle 'highlight' Class</button>
    <script>
        function addClass() {
            document.getElementById("example").classList.add("highlight");
        }
        function removeClass() {
            document.getElementById("example").classList.remove("bold");
        }
        function toggleClass() {
            document.getElementById("example").classList.toggle("highlight");
        }
    </script>
</body>
</html>
Adding a Class (addClass()): Adds the highlight class to the element, changing its appearance based on the CSS rules.
Removing a Class (removeClass()): Removes the bold class from the element, removing the bold styling.
Toggling a Class (toggleClass()): Adds the highlight class if it is absent, or removes it if it is already present.
3. Set CSS Styles Using JavaScript
You can directly manipulate the CSS styles of an element using the style property. This allows you to dynamically change how elements appear on the page.


// Changing multiple CSS properties
document.getElementById("demo").style.color = "red";
document.getElementById("demo").style.fontSize = "20px";
// Adding more than one style
document.getElementById("demo").style.cssText = "color: blue; font-size: 18px;";
4. Create, Add, and Remove Elements
You can create new elements, add them to the DOM, insert them at a specific position, or remove existing elements using JavaScript.

document.createElement(): Creates a new element.
appendChild(): Adds an element as the last child of a parent element.
insertBefore(): Inserts an element before a specified child element.
element.remove(): Removes an element directly.
removeChild(): Removes a child element from its parent.

// Create a new element
let newDiv = document.createElement("div");
newDiv.textContent = "This is a new div";

// Add the element to the DOM
document.body.appendChild(newDiv);

// Create another element
let anotherDiv = document.createElement("div");
anotherDiv.textContent = "Inserted before the new div";

// Insert before an existing element
document.body.insertBefore(anotherDiv, newDiv);

// Remove the element
newDiv.remove();
createElement() creates new HTML elements dynamically.
appendChild() adds an element to the end of a parent element.
insertBefore() inserts an element before a specified element.
remove() removes an element from the DOM.
These methods allow dynamic modification of the webpage structure.
5. Manipulate Element Attributes
You can easily get, set, or remove the attributes of an HTML element using the following methods:

getAttribute(): Retrieves the value of an attribute.
setAttribute(): Sets a new value for an attribute.
removeAttribute(): Removes an attribute.

// Get the value of an attribute
let src = document.getElementById("image").getAttribute("src");

// Set a new value for an attribute
document.getElementById("image").setAttribute("src", "new-image.jpg");

// Remove an attribute
document.getElementById("image").removeAttribute("src");
6. Manipulate Data Attributes
HTML5 introduced data attributes, which are custom attributes that you can use to store extra information about an element. These are particularly useful for adding data to an element without affecting its visual structure.

dataset: A special property in JavaScript that allows you to access data attributes.

// Setting a data attribute
document.getElementById("demo").dataset.userId = "12345";
// Getting a data attribute
let userId = document.getElementById("demo").dataset.userId;
console.log(userId); // Outputs: 12345 */