---
sidebar_position: 1
---

# Class, Object, and Inheritance

## Class and Object

### Class

A **class** is a blueprint or template for creating objects.

- It defines **fields** (attributes/properties) and **methods** (behaviors/functions).
- Can include constructors, static blocks, and nested classes.
- Loaded once by the class loader and stored in the **Method Area**.
- No memory for fields is allocated until an object is created.
- Classes help organize code and promote reusability.

```java
class Car {
    String color;
    void drive() {
        System.out.println("Driving...");
    }
}
```

### Object

An **object** is an instance of a class.

- Has its own state (values of fields) and behavior (methods).
- Created using the `new` keyword; memory is allocated in the **heap**.
- Multiple objects can be created from the same class, each with independent state.
- Objects are garbage collected when no longer referenced.

```java
Car myCar = new Car(); // Object creation
myCar.color = "Red";
myCar.drive();
```

### Key Differences

| Class                     | Object                   |
| ------------------------- | ------------------------ |
| Blueprint/template        | Instance of a class      |
| No memory allocated       | Memory allocated in heap |
| Defines structure         | Has actual data/state    |
| Loaded once               | Can create many objects  |
| Stored in **Method Area** | **Stored in Heap**       |

### Anonymous Object

An object created without a reference variable.

- Useful for one-time method calls or quick operations.
- Destroyed after the statement; no reference is kept.

```java
new Car().drive(); // Anonymous object
```

- Common in event handling and callbacks.
- Saves memory if the object is not needed after the method call.

:::tip

- **Class:** Blueprint, defines structure, no memory until instantiated.
- **Object:** Instance, has state/behavior, memory allocated in heap.
- **Anonymous Object:** No reference, used for one-time actions.

Use classes to model real-world entities and objects to represent specific instances in your programs.
:::

## Inheritance

:::info What is Inheritance?

- **Inheritance** is a mechanism where a new class (subclass) acquires the properties and behaviors of an existing class (superclass).
- It promotes code reusability and establishes an "is-a" relationship.
- The `extends` keyword is used to inherit from a class.
  :::

```java
class Animal {
    void eat() {
        System.out.println("Eating...");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Barking...");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.eat();  // Inherited method
        dog.bark(); // Own method
    }
}
```

### Types of Inheritance

| Type         | Description                                  |
| ------------ | -------------------------------------------- |
| Single       | One class inherits from one superclass       |
| Multilevel   | Chain of inheritance (A → B → C)             |
| Hierarchical | Multiple classes inherit from one superclass |
| Multiple     | Not supported via classes (use interfaces)   |

:::warning
Java does not support multiple inheritance through classes to avoid the "diamond problem." Use interfaces instead.
:::

## `this` and `super` Keywords

### `this` Keyword

- Refers to the current object.
- Used to differentiate instance variables from parameters.
- Can invoke current class methods and constructors.

```java
class Example {
    int value;

    Example(int value) {
        this.value = value; // 'this' differentiates instance variable
    }

    void display() {
        System.out.println("Value: " + this.value);
    }
}
```

### `super` Keyword

- Refers to the immediate parent class object.
- Used to access parent class methods and constructors.
- Must be the first statement in a constructor if used.

```java
class Parent {
    Parent() {
        System.out.println("Parent Constructor");
    }
}

class Child extends Parent {
    Child() {
        super(); // Calls Parent constructor
        System.out.println("Child Constructor");
    }
}
```

## Inner Class

:::info Inner Classes
An inner class is a class defined within another class. Types include:

- **Member Inner Class**: Non-static class inside another class
- **Static Nested Class**: Static class inside another class
- **Local Inner Class**: Class defined inside a method
- **Anonymous Inner Class**: Class without a name, usually for one-time use
  :::

### Static Nested Class

A static class inside another class that does not require an instance of the outer class.

```java
class OuterClass {
    static int staticVar = 10;

    static class NestedClass {
        void display() {
            System.out.println("Static var: " + staticVar);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        OuterClass.NestedClass nested = new OuterClass.NestedClass();
        nested.display(); // Outputs: Static var: 10
    }
}
```

:::tip When to Use

- **Member Inner Class**: When the inner class needs access to instance members of the outer class.
- **Static Nested Class**: When the inner class doesn't need access to instance members.
- **Local Inner Class**: When the inner class is specific to a method and encapsulates method-specific logic.
- **Anonymous Inner Class**: When a one-time implementation of an interface, abstract class, or superclass is needed.
  :::
