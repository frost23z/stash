---
sidebar_position: 5
---

# Stream API

:::info Stream API Overview
Introduced in Java 8, the Stream API provides a functional programming approach to process collections of data declaratively.

**Key Features**:

- **Lazy Evaluation**: Operations are executed only when a terminal operation is invoked.
- **Parallel Processing**: Streams can process data concurrently.
- **Immutability**: Streams do not modify the source data.
- **Non-Reusability**: Streams cannot be reused after a terminal operation.
  :::

## Basic Usage

```java
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
List<String> filtered = names.stream()
                             .filter(name -> name.startsWith("A"))
                             .collect(Collectors.toList());
System.out.println(filtered); // Outputs: [Alice]
```

:::warning Non-Reusability
Streams cannot be reused after a terminal operation:

```java
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
var stream = names.stream();
stream.forEach(System.out::println); // Terminal operation
stream.forEach(System.out::println); // Throws IllegalStateException
```

:::

## Common Stream Functions

### Intermediate Operations

These operations return a new stream and are lazy (executed only when needed).

**`filter(Predicate)`** - Filters elements:

```java
List<Integer> even = numbers.stream()
                            .filter(n -> n % 2 == 0)
                            .collect(Collectors.toList());
```

**`map(Function)`** - Transforms elements:

```java
List<Integer> lengths = names.stream()
                             .map(String::length)
                             .collect(Collectors.toList());
```

**`sorted()`** - Sorts elements:

```java
List<Integer> sorted = numbers.stream()
                              .sorted()
                              .collect(Collectors.toList());
```

**`distinct()`** - Removes duplicates:

```java
List<Integer> unique = numbers.stream()
                              .distinct()
                              .collect(Collectors.toList());
```

### Terminal Operations

These operations produce a result and consume the stream.

**`forEach(Consumer)`** - Performs an action for each element:

```java
names.stream().forEach(System.out::println);
```

**`collect(Collector)`** - Collects elements into a collection:

```java
List<String> list = names.stream().collect(Collectors.toList());
```

**`reduce()`** - Reduces elements to a single value:

```java
int sum = numbers.stream().reduce(0, Integer::sum);
```

**`count()`** - Returns the count of elements:

```java
long count = names.stream().count();
```

**`anyMatch()`, `allMatch()`, `noneMatch()`** - Check conditions:

```java
boolean hasAlice = names.stream().anyMatch(n -> n.equals("Alice"));
```

## Parallel Streams

:::info Parallel Streams
Parallel streams divide data into chunks for concurrent processing.

- Use `parallelStream()` or `stream().parallel()`.
  :::

```java
List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
numbers.parallelStream()
       .forEach(n -> System.out.println(Thread.currentThread().getName() + " - " + n));
```

:::caution
Avoid `sorted()` with parallel streams due to unpredictable results.

```java
List<Integer> numbers = Arrays.asList(5, 3, 1, 4, 2);

// Sequential stream with sorted - works correctly
List<Integer> sortedNumbers = numbers.stream()
                                     .sorted()
                                     .collect(Collectors.toList());
System.out.println(sortedNumbers); // Outputs: [1, 2, 3, 4, 5]

// Avoid using sorted with parallel streams
List<Integer> parallelSortedNumbers = numbers.parallelStream()
                                             .sorted()
                                             .collect(Collectors.toList());
System.out.println(parallelSortedNumbers); // May produce unpredictable results
```

:::

## `forEach` Method

:::info `forEach` Method
A terminal operation used for side effects like printing or logging.

- Avoid modifying the data source within `forEach`.
  :::

```java
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");

// Using Lambda Expression
names.stream().forEach(name -> System.out.println("Name: " + name));

// Using Method Reference
names.stream().forEach(System.out::println);
```
