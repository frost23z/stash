---
sidebar_position: 6
---

# Wrapper Classes

:::info Wrapper Classes
Wrapper classes provide a way to use primitive data types as objects. Each primitive type has a corresponding wrapper class:
:::

| Primitive | Wrapper     |
| --------- | ----------- |
| `byte`    | `Byte`      |
| `short`   | `Short`     |
| `int`     | `Integer`   |
| `long`    | `Long`      |
| `float`   | `Float`     |
| `double`  | `Double`    |
| `char`    | `Character` |
| `boolean` | `Boolean`   |

## Autoboxing and Unboxing

:::info Autoboxing
Automatic conversion of primitive types to their wrapper class objects.
:::

```java
int num = 10;
Integer wrapped = num; // Autoboxing
```

:::info Unboxing
Automatic conversion of wrapper class objects to their primitive types.
:::

```java
Integer wrapped = 10;
int num = wrapped; // Unboxing
```

## Why Use Wrapper Classes?

1. **Collections**: Java collections like `ArrayList` can only store objects, not primitives.
2. **Null values**: Wrapper classes can hold `null` values, primitives cannot.
3. **Utility methods**: Wrapper classes provide useful methods for parsing, conversion, etc.

```java
// Parsing strings to numbers
int num = Integer.parseInt("123");
double d = Double.parseDouble("3.14");

// Converting numbers to strings
String str = Integer.toString(100);

// Useful constants
int max = Integer.MAX_VALUE;
int min = Integer.MIN_VALUE;
```

## Common Pitfalls

:::warning NullPointerException
Be careful when unboxing `null` values:

```java
Integer wrapped = null;
int num = wrapped; // Throws NullPointerException
```

:::

:::warning Object Comparison
Use `equals()` instead of `==` for wrapper object comparison:

```java
Integer a = 128;
Integer b = 128;
System.out.println(a == b);       // false (different objects)
System.out.println(a.equals(b));  // true (same value)

// Note: Values -128 to 127 are cached, so == works for small values
Integer c = 127;
Integer d = 127;
System.out.println(c == d);       // true (cached)
```

:::
