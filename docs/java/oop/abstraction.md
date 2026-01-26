---
sidebar_position: 4
---

# Abstraction

## Abstract Class

:::info Abstract Class
An abstract class is a blueprint for other classes and cannot be instantiated directly.

- Declared with the `abstract` keyword
- Can include **abstract methods** (methods without implementation) that must be overridden by subclasses
- Can include **concrete methods** (methods with implementation) that can be inherited by subclasses
- Abstract classes allow code reuse and enforce a structure for subclasses
  :::

### Key Features

- Cannot be instantiated directly.
- Can have both abstract and concrete methods.
- Can have constructors, which are called during subclass instantiation.
- Abstract methods cannot be private, static, or final.

```java
abstract class Shape {
    protected String color;

    public Shape(String color) {
        this.color = color;
    }

    abstract double calculateArea();

    public void displayColor() {
        System.out.println("Color: " + color);
    }
}

class Circle extends Shape {
    private double radius;

    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    double calculateArea() {
        return Math.PI * radius * radius;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape circle = new Circle("Red", 5.0);
        circle.displayColor();  // Outputs: Color: Red
        System.out.println("Area: " + circle.calculateArea()); // Outputs: Area: 78.53...
    }
}
```

## Interface

:::note Interface
An **Interface** defines a contract for behavior and is implemented by classes.

Key characteristics:

- All methods are `public` and `abstract` by default (pre-Java 8).
- All variables are `public`, `static`, and `final` by default.
- Supports multiple inheritance.
- Can have default and static methods (since Java 8).
- Functional interfaces (with a single abstract method) are used in lambda expressions.
  :::

```java
interface Animal {
    void eat();     // implicitly public and abstract
    void sleep();
}

class Dog implements Animal {
    @Override
    public void eat() {
        System.out.println("Dog is eating");
    }

    @Override
    public void sleep() {
        System.out.println("Dog is sleeping");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal dog = new Dog();
        dog.eat();   // Outputs: Dog is eating
        dog.sleep(); // Outputs: Dog is sleeping
    }
}
```

### Default and Static Methods (Java 8+)

```java
interface Vehicle {
    void start();

    default void stop() {
        System.out.println("Vehicle stopped");
    }

    static void service() {
        System.out.println("Service scheduled");
    }
}

class Car implements Vehicle {
    @Override
    public void start() {
        System.out.println("Car started");
    }
}

public class Main {
    public static void main(String[] args) {
        Car car = new Car();
        car.start();  // Outputs: Car started
        car.stop();   // Outputs: Vehicle stopped
        Vehicle.service(); // Outputs: Service scheduled
    }
}
```

### Functional Interfaces

:::info Functional Interface
A functional interface has exactly one abstract method and is used with lambda expressions.
:::

```java
@FunctionalInterface
interface Greeting {
    void sayHello(String name);
}

public class Main {
    public static void main(String[] args) {
        Greeting greeting = (name) -> System.out.println("Hello, " + name + "!");
        greeting.sayHello("John"); // Outputs: Hello, John!
    }
}
```

### Marker Interface

A marker interface has no methods and is used to mark a class for specific behavior (e.g., `Serializable`).

```java
interface Marker {}

class Example implements Marker {
    // Class marked with Marker interface
}
```

### Extending Interfaces

```java
interface A {
    void methodA();
}

interface B extends A {
    void methodB();
}

class Implementation implements B {
    @Override
    public void methodA() {
        System.out.println("Method A from Interface A");
    }

    @Override
    public void methodB() {
        System.out.println("Method B from Interface B");
    }
}
```

## Abstract Class vs Interface

| Feature       | Abstract Class                                 | Interface                                       |
| ------------- | ---------------------------------------------- | ----------------------------------------------- |
| Instantiation | Cannot be instantiated                         | Cannot be instantiated                          |
| Methods       | Abstract and concrete methods                  | Abstract (pre-Java 8), default/static (Java 8+) |
| Constructor   | Can have constructors                          | Cannot have constructors                        |
| Purpose       | "is-a" relationship (shared code)              | "can-do" relationship (API contract)            |
| Usage         | For related classes with shared implementation | For unrelated classes needing common behavior   |

## When to Use

:::tip When to Use Abstract Classes
Use abstract classes when:

- You need to share code among closely related classes.
- You want to provide a common base class with default behavior.
- You need constructors or non-final instance variables.
  :::

:::tip When to Use Interfaces
Use interfaces when:

- You need to define a contract for unrelated classes.
- You want to achieve multiple inheritance.
- You need to take advantage of default or static methods (Java 8+).
- You are designing functional interfaces for lambda expressions.
  :::
