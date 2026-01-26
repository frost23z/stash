---
sidebar_position: 8
---

# Optional Class

:::info Optional Class
The `Optional` class (introduced in Java 8) is a container object that may or may not contain a non-null value.

- It helps avoid `NullPointerException` by providing methods to handle null values gracefully.
- It encourages a functional programming style.
  :::

## Creating Optional Objects

```java
import java.util.Optional;

// Empty Optional
Optional<String> empty = Optional.empty();

// Optional with non-null value
Optional<String> value = Optional.of("Hello");

// Optional with nullable value
Optional<String> nullable = Optional.ofNullable(null);
```

:::warning
`Optional.of()` throws `NullPointerException` if the value is null. Use `Optional.ofNullable()` for nullable values.
:::

## Common Methods

### Checking for Value

```java
Optional<String> optional = Optional.of("Hello");

// Check if value is present
if (optional.isPresent()) {
    System.out.println(optional.get()); // Hello
}

// Execute action if present
optional.ifPresent(System.out::println); // Hello
```

### Getting Values

```java
Optional<String> optional = Optional.ofNullable(null);

// Get with default value
System.out.println(optional.orElse("Default")); // Default

// Get with supplier
System.out.println(optional.orElseGet(() -> "Computed Default")); // Computed Default

// Throw exception if empty
try {
    System.out.println(optional.orElseThrow(() ->
        new IllegalArgumentException("Value is missing")));
} catch (Exception e) {
    System.out.println(e.getMessage()); // Value is missing
}
```

### Transforming Values

```java
Optional<String> optional = Optional.of("Hello");

// Transform with map
Optional<Integer> length = optional.map(String::length);
System.out.println(length.orElse(0)); // 5

// Filter values
optional.filter(value -> value.startsWith("H"))
        .ifPresent(System.out::println); // Hello
```

## Complete Example

```java
import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        Optional<String> optional = Optional.ofNullable(getValue());

        optional.ifPresent(value -> System.out.println("Value: " + value));

        String result = optional.orElse("Default Value");
        System.out.println("Result: " + result);

        optional.map(String::toUpperCase)
                .ifPresent(System.out::println);
    }

    private static String getValue() {
        return null; // Simulates a method that may return null
    }
}
```

## Method Summary

| Method                  | Description                          |
| ----------------------- | ------------------------------------ |
| `of(T)`                 | Creates Optional with non-null value |
| `ofNullable(T)`         | Creates Optional that may be empty   |
| `empty()`               | Creates empty Optional               |
| `isPresent()`           | Returns true if value exists         |
| `ifPresent(Consumer)`   | Executes action if value exists      |
| `get()`                 | Returns value (throws if empty)      |
| `orElse(T)`             | Returns value or default             |
| `orElseGet(Supplier)`   | Returns value or computed default    |
| `orElseThrow(Supplier)` | Returns value or throws exception    |
| `map(Function)`         | Transforms value if present          |
| `filter(Predicate)`     | Filters value based on condition     |
| `flatMap(Function)`     | Transforms to Optional and flattens  |
