---
sidebar_position: 8
---

# Lambda Expressions

:::note Lambda Expressions

- Lambda expressions provide a concise way to represent anonymous functions, introduced in Java 8.
- Commonly used with functional interfaces (interfaces with a single abstract method).
- **Benefits**:
    - Reduces boilerplate code.
    - Enhances readability and maintainability.
    - Simplifies operations on collections and functional interfaces.
      :::

## Basic Syntax

**Syntax:** `(parameters) -> expression` or `(parameters) -> { statements }`

```java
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

## Using with Collections

Simplifies operations like filtering, mapping, and iterating.

```java
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie");

        // Using lambda with forEach
        names.forEach(name -> System.out.println(name));

        // Using method reference
        names.forEach(System.out::println);
    }
}
```

## Functional Interfaces

Java provides built-in functional interfaces in `java.util.function`:

| Interface       | Method        | Description                 |
| --------------- | ------------- | --------------------------- |
| `Predicate<T>`  | `test(T t)`   | Returns boolean             |
| `Function<T,R>` | `apply(T t)`  | Transforms T to R           |
| `Consumer<T>`   | `accept(T t)` | Consumes T, returns nothing |
| `Supplier<T>`   | `get()`       | Supplies T                  |

### Predicate Example

```java
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> isEven = n -> n % 2 == 0;
        System.out.println(isEven.test(4)); // Outputs: true
        System.out.println(isEven.test(5)); // Outputs: false
    }
}
```

### Function Example

```java
import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        Function<String, Integer> stringLength = s -> s.length();
        System.out.println(stringLength.apply("Hello")); // Outputs: 5
    }
}
```

### Consumer Example

```java
import java.util.function.Consumer;

public class Main {
    public static void main(String[] args) {
        Consumer<String> printer = s -> System.out.println("Value: " + s);
        printer.accept("Test"); // Outputs: Value: Test
    }
}
```

### Supplier Example

```java
import java.util.function.Supplier;

public class Main {
    public static void main(String[] args) {
        Supplier<Double> randomNumber = () -> Math.random();
        System.out.println(randomNumber.get()); // Outputs: random number
    }
}
```

## Method References

Method references are a shorthand for lambda expressions that call an existing method.

| Type                    | Syntax                    | Example            |
| ----------------------- | ------------------------- | ------------------ |
| Static method           | `ClassName::staticMethod` | `Math::abs`        |
| Instance method         | `instance::method`        | `str::toUpperCase` |
| Instance method of type | `ClassName::method`       | `String::length`   |
| Constructor             | `ClassName::new`          | `ArrayList::new`   |

```java
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie");

        // Method reference instead of lambda
        names.forEach(System.out::println);

        // Static method reference
        names.stream()
             .map(String::toUpperCase)
             .forEach(System.out::println);
    }
}
```
