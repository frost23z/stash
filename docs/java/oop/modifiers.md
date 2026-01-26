---
sidebar_position: 2
---

# Modifiers

## Access Modifiers

:::info Access Modifiers
Access modifiers define the visibility and accessibility of classes, methods, and variables.
:::

|                                | private | default | protected | public |
| :----------------------------- | :-----: | :-----: | :-------: | :----: |
| Same Class                     |   ✅    |   ✅    |    ✅     |   ✅   |
| Same Package                   |   ❌    |   ✅    |    ✅     |   ✅   |
| Same Package Subclass          |   ❌    |   ❌    |    ✅     |   ✅   |
| Different Package Subclass     |   ❌    |   ❌    |    ✅     |   ✅   |
| Different Package Non-SubClass |   ❌    |   ❌    |    ❌     |   ✅   |

## Non-Access Modifiers

:::info Non-Access Modifiers
Non-access modifiers provide additional functionality to classes, methods, and variables. Common non-access modifiers include `static`, `final`, `abstract`, `synchronized`, and `volatile`.
:::

### Static Keyword

:::info Static Keyword
The `static` keyword makes a variable, method, or block belong to the class rather than instances. It is shared across all instances and can be accessed without creating an object.
:::

#### Static Variables

- Shared by all instances of a class.
- Initialized once when the class is loaded.
- Accessed using the class name.

```java
class Example {
    static int staticVar = 0;
    void increment() {
        staticVar++; // ✅ Accessing static variable within instance method
    }
}

public class Main {
    public static void main(String[] args) {
        Example obj1 = new Example();
        obj1.increment();
        System.out.println(Example.staticVar); // Outputs: 1
    }
}
```

#### Static Methods

- Called without creating an object.
- Can access static variables directly but require an object reference to access instance variables.

```java
class Example {
    static void greet() {
        System.out.println("Hello!");
    }
}

public class Main {
    public static void main(String[] args) {
        Example.greet(); // Outputs: Hello!
    }
}
```

#### Static Nested Class

- A static class inside another class.
- Does not require an instance of the outer class.
- Can access static members of the outer class.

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

#### Order of Execution

- Static variables and blocks are executed in the order they appear in the class.
- They run only once when the class is loaded.

```java
class Example {
    static int staticVar = initializeStaticVar();
    static {
        System.out.println("Static block executed.");
    }

    static int initializeStaticVar() {
        System.out.println("Static variable initialized.");
        return 42;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("Static var: " + Example.staticVar);
    }
}
// Output:
// Static variable initialized.
// Static block executed.
// Static var: 42
```

### Final Keyword

:::info Final Keyword
The `final` keyword is used to create constants, prevent method overriding, and prevent class inheritance.
:::

- **Final Variable**: Value cannot be changed once assigned.
- **Final Method**: Cannot be overridden by subclasses.
- **Final Class**: Cannot be extended.

```java
final class FinalClass {
    final int CONSTANT = 100;

    final void display() {
        System.out.println("Constant: " + CONSTANT);
    }
}
```
