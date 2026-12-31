
// String:  a string in JavaScript is a series of characters that are surrounded by quotes. There are three types of quotes in JavaScript, which are.
// Strings have three type in js.   single-qouted string     double-qouted string    backtick-string(template)

let s1 = 'hello'
console.log(s1)
let s2 = "hello"
console.log(s2)
let s3 = `backtick ${34 + 56}`      // template string 
console.log(s3)   // backtick 90
let s4 = ` 
       This is a 
       multiline
       string`;
console.log(s4)
// creating using the string constructor, are treated as object 
let s8 = new String("This is a string");
console.log(s8)   //  [string: 'This is a string']
// Breaking long string: Using a backslash(\) to break a long string is not recommended, as it is not supported in strict mode. Instead, use template literal or string  concatention.
const str4 = "'GeeksforGeeks' is \ a learning portal";
console.log(str4);  
//* NOTE: This method might not be supported on all browsers. A better way to break a string by using the string addition, or template string./

// finding substring af a string: we can extract  a portion of a string using the substring() method.
let sk = "There is no co-relation between the java and the javascript"
console.log(sk.substring(12,23))  // co-relation 

// converting the string into the uppercase and lowercase.
console.log(sk.toUpperCase());  // THERE IS NO CO-RELATION BETWEEN THE JAVA AND THE JAVASCRIPT
console.log(sk.toLowerCase())    // there is no co-relation between the java and the javascript

// String search in javaScript: find the first index of a substring within a string  using indexOf() method.
let sk1 = 'def abc abc';
console.log(sk1.indexOf('abc'))  // 4
console.log(sk1.lastIndexOf())   // 8  

// String replace in JavaScript: Replace occurences of a substring using the replace() method. By default, replace() only replaces the first occurence. To replace all occurences, use a regular expression with a flag.
let z = "Learn HTML at GFG and HTML is useful";
console.log(z.replace(/HTML/g, "JavaScript"))  // Learn JavaScript at GFG and JavaScript is useful

// Trimming whitespace from string; Remove leading whitespaces using trim() method.
let y1 = '   learn JavaScript   ';
console.log(y1.trim());

// Access characters from string : access individual characters in a string using bracket notation and charAt() method. 
let s9 = "learn Javascript"
console.log(s9[4])   // n
console.log(s9.charAt(3)) // r 

// String comparision in javaScript: There are some inbuilt methods that can be used to compare strings such as the equality operator and anothere like localCompare() method.
let w = 'Ajay';
let w1 = new String("Ajay")
console.log(w == w1)   // true  (type coercion in case of double equal-to (==), note: The equality operator (==) may return type when comparing a string object with a primitive string due to type coercion. However, === (strict equality) returns false because objects and primitives are different types. The localeCompare() method compares strings lexicographically.
console.log(w === w1)   // false (strict comparision comparing the reference .
console.log(w.localeCompare(w2));  // 0 (means they are equal lexicographically)

//! Are the strings created by the new keyword are same as the normal strings : 
// NO, the string created by the new keyword is an object and is not the same as nornal strings.

// numeric Strings: javaScript automatically converts the numeric strings to numbers in most operations like. 
let u = "100" / "10"
console.log(u);     //   10


// Date Object's String Value
// Date Object having date and time
const currentDate = new Date()

// date object's string value
const currentDate_String = currentDate.toString()

console.log("Date Object's String Value: " + currentDate_String)

/* JavaScript String Properties
A JavaScript property is a member of an object that associates a key with a value. There is no static property in the string only instance property.

Instance Property: An instance property is a property that has a new copy for every new instance of the class. */
/* length	Find out the size of that object
constructor	Return the string constructor function for the object. */

/* JavaScript String Methods
JavaScript methods are actions that can be performed on objects. There are two types of String methods in JavaScript.

Static Method: If the method is called using the string class itself then it is called a static method.
Static Methods

Description

fromCharCode()	Create a string from the given sequence of UTF-16 code units.
fromCodePoint()	Return a string or an element for the given sequence of code point values (ASCII value). */


/* Instance Method: If the method is called on an instance of a string then it is called an instance method.
Instance Methods

Description

at()	Find the character at the specified index.
anchor()	Creates an anchor element that is used as a hypertext target.
charAt()	Returns that character at the given index of the string.
charCodeAt()	Returns a Unicode character set code unit of the character present at the index in the string.
codePointAt()	Return a non-negative integer value i.e, the code point value of the specified element.
concat()	Join two or more strings together in JavaScript.
endsWith()	Whether the given string ends with the characters of the specified string or not.
includes()	Returns true if the string contains the characters, otherwise, it returns false.
indexOf()	Finds the index of the first occurrence of the argument string in the given string.
lastIndexOf()	Finds the index of the last occurrence of the argument string in the given string.
localeCompare()	Compare any two elements and returns a positive number
match()	Search a string for a match against any regular expression.
matchAll()	Return all the iterators matching the reference string against a regular expression.
normalize()	Return a Unicode normalization form of a given input string.
padEnd()	Pad a string with another string until it reaches the given length from rightend.
padStart()	Pad a string with another string until it reaches the given length from leftend.
repeat()	Build a new string containing a specified number of copies of the string.
replace()	Replace a part of the given string with some another string or a regular expression
replaceAll()	Returns a new string after replacing all the matches of a string with a specified string/regex.
search()	Search for a match in between regular expressions and a given string object.
slice()	Return a part or slice of the given input string.
split()	Separate given string into substrings using a specified separator provided in the argument.
startsWith()	Check whether the given string starts with the characters of the specified string or not.
substr()	Returns the specified number of characters from the specified index from the given string.
substring()	Return the part of the given string from the start index to the end index.
toLowerCase()	Converts the entire string to lowercase.
toLocaleLowerCase()	Returns the calling string value converted to a lowercase letter.
toLocaleUpperCase()	Returns the calling string value converted to a uppercase letter.
toUpperCase()	Converts the entire string to uppercase.
toString()	Return the given string itself.
trim()	Remove the white spaces from both ends of the given string.
trimEnd()	Remove white space from the end of a string.
trimStart()	Remove white space from the start of a string.
valueOf()	Return the value of the given string. */

/* Common Use Cases of JavaScript Strings
JavaScript strings are widely used for various operations, including:

Manipulating Text Content: Extracting, replacing, and transforming text in web applications.
Data Validation: Checking and validating user inputs.
Localization: Adapting applications for different languages and regions using string methods like toLocaleString(). */

/* Comparison with Other Data Types
JavaScript strings can be compared with other data types to understand their unique properties:

Arrays: While both strings and arrays are iterable, strings are immutable whereas arrays are mutable.
Numbers: Strings and numbers can be coerced into each other, but their behaviors in arithmetic and concatenation operations differ. */