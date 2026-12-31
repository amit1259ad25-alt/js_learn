// JavaScript Static methods and properties are defined on a class itself than its instances, and are accessed using the class name. They are commonly used for utility functions or shared data that doesn't deped on object instances.
// ∙ Declared using the static keyword inside a class.
// ∙ Accessed using the class name, not object instances.
// ∙ Useful for utility functions and shared class-level data.

/*  syntax:
class ClassName {
    static methodName() {
        // method logic
    }
} 
*/
class MathUtils {
    static add(a, b) {
        return a + b;
    }

    static multiply(a, b) {
        return a * b;
    }
}

// Calling static methods on the class
console.log(MathUtils.add(5, 3));
console.log(MathUtils.multiply(4, 6));
/*       Characteristics of Static Methods
 ∙ Class-Based: Static methods are invoked on the class itself, not on instances of the class.
 ∙ No Access to Instance Properties: Static methods have access to this, but it refers to the class itself, not an instance or instance-specific properties.
 ∙ Common Use Cases: Utility functions (e.g., mathematical operations, string manipulations), Factory methods for object creation, Shared logic that doesn’t depend on individual objects. 
*/

// Static Method Singleton Pattern
// Static methods can be used to implement design patterns like the Singleton, where only one instance of the class is allowed.

class DB{
    static instance
    constructor()
    {
        if(DB.instance)
        {
            return DB.instance
        }
        DB.instance=this
    }
  static  getInstance()
    {
        if(!DB.instance)
        {
            DB.instance=new DB()
        }
        return DB.instance
    }
}
const obj1=new DB()
const obj2=new DB()
console.log(obj1===obj2)
// In the DB class, the getInstance() method ensures that only one instance of the class is created. If an instance already exists, it returns the existing one. This is an implementation of the Singleton pattern, ensuring a single point of access to the class.
