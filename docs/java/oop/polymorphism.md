---
sidebar_position: 3
---

# Polymorphism

:::info What is Polymorphism?
Polymorphism means "many forms." It allows objects to be treated as instances of their parent class rather than their actual class. There are two types:

- **Compile-time (Static)**: Method overloading
- **Runtime (Dynamic)**: Method overriding
  :::

## Method Overloading (Compile-time)

:::info Method Overloading
Multiple methods with the same name but different parameters (number, type, or order).
:::

```java
class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }
}

public class Main {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println(calc.add(5, 3));       // Outputs: 8
        System.out.println(calc.add(5.0, 3.0));   // Outputs: 8.0
        System.out.println(calc.add(5, 3, 2));    // Outputs: 10
    }
}
```

## Method Overriding (Runtime)

:::info Method Overriding
A subclass provides a specific implementation of a method already defined in its parent class.
:::

```java
class Animal {
    void sound() {
        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Dog barks");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Cat meows");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal animal1 = new Dog();
        Animal animal2 = new Cat();

        animal1.sound(); // Outputs: Dog barks
        animal2.sound(); // Outputs: Cat meows
    }
}
```

## Key Differences

| Overloading                        | Overriding                            |
| ---------------------------------- | ------------------------------------- |
| Same class                         | Parent-child relationship             |
| Different parameters               | Same signature                        |
| Compile-time polymorphism          | Runtime polymorphism                  |
| Can have different return types    | Must have same return type            |
| `static` methods can be overloaded | `static` methods cannot be overridden |

## Upcasting and Downcasting

:::info Type Casting

- **Upcasting**: Converting a subclass reference to a superclass reference (implicit).
- **Downcasting**: Converting a superclass reference to a subclass reference (explicit).
  :::

```java
class Animal {
    void eat() {
        System.out.println("Animal eats");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Dog barks");
    }
}

public class Main {
    public static void main(String[] args) {
        // Upcasting (implicit)
        Animal animal = new Dog();
        animal.eat(); // Works
        // animal.bark(); // Error: Animal doesn't have bark()

        // Downcasting (explicit)
        Dog dog = (Dog) animal;
        dog.bark(); // Works
    }
}
```

:::warning
Always use `instanceof` before downcasting to avoid `ClassCastException`:

```java
if (animal instanceof Dog) {
    Dog dog = (Dog) animal;
    dog.bark();
}
```

:::
