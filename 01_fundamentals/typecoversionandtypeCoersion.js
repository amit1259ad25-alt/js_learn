// Type conversion(Explicit type casting) : it is the process in javascript in which the datatypes of the variables is converted from one type to another type manuallly. this is also known as explict type casting .
/*
 ∙ performed manually by the programmer.
 ∙ Uses built-in JavaScript methods like Number(), String() and Boolean() 
 ∙ ensures control over data types in code. 
 */ 


 // String to Number : we can convert a string into numbers using the Number() function, parseInt(), and parseFloat() methods.
 let s = "123"
 let n = Number(s)   // Converts string to number 
 console.log(n)   // 123

 // Number to String: We can convert a numver into a String using String(), .toString() function or we can concatenate it with an empyt strig("").
let a = 123
let b = a + "";
console.log("the value of a is: "+a+" the type of a is: "+typeof(String(a)))   // String
console.log("b is equal to: "+b+" the type of b is "+ typeof(b));        // String 
console.log("the value of a is: "+ a +" and the type of a is: "+typeof(a.toString()));

// Boolean to Number: We can convert a boolean into a number using Number(), so true become 1 and false become 0.
let bool = true;
let n1 = Number(bool); // converts boolean to Nubmer
console.log(n1);

// Boolean to String : We can covert boolean into String  using String(), .toString() and by concatening it with a empty string.
let bool1 = true;
let s1 = bool1+ "";  // converts boolean to a string .
console.log("the value of bool1 is: " +bool1+"  and the type of the bool1 is: "+typeof(String(bool1))); // String 
console.log("the value of the s1 is: "+ s1+ " and the type of the s1 is: "+typeof(s1));   // String 
console.log('the value of the bool1 is : '+ bool1+' and the type of the bool1 is: '+typeof(bool1.toString()));   // String 


// comparision of the different type ; 
let s2 = "10";
let n2 = 10;
console.log(s2==n2) /// true, javaScript converts str to number.



//* Things to learn: type coersion . 

