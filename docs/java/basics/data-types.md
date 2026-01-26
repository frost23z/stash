---
sidebar_position: 1
---

# Data Types

## Primitive Data Types

| Type      | Size    | Description                                     |
| --------- | ------- | ----------------------------------------------- |
| `byte`    | 1 byte  | 8-bit signed integer                            |
| `short`   | 2 bytes | 16-bit signed integer                           |
| `int`     | 4 bytes | 32-bit signed integer                           |
| `long`    | 8 bytes | 64-bit signed integer                           |
| `float`   | 4 bytes | Single-precision 32-bit IEEE 754 floating point |
| `double`  | 8 bytes | Double-precision 64-bit IEEE 754 floating point |
| `char`    | 2 bytes | Single 16-bit Unicode character                 |
| `boolean` | 1 bit   | Stores `true` or `false` values                 |

:::warning Default Types
In Java, the default integer type is `int`, and the default floating-point type is `double`. To use `long` or `float`, you must specify them explicitly:

```java
long bigNumber = 10000000000L;  // Suffix 'L' for long
float decimalNumber = 3.14F;   // Suffix 'F' for float
```

:::

## Special Features

:::info Numeric Literals
Numeric literals can be represented in decimal, hexadecimal, octal, or binary formats.

```java
int decimal = 100;              // Decimal
int hex = 0x64;                 // Hexadecimal
int octal = 0144;               // Octal
int binary = 0b1100100;         // Binary
```

Use underscores (`_`) in numeric literals for better readability:

```java
int x = 1_00_000;               // 100000
```

:::

## Type Casting

:::info Implicit Casting (Widening)
Automatic conversion from smaller to larger type:

```java
int num = 100;
double doubleNum = num;  // int to double (automatic)
```

:::

:::info Explicit Casting (Narrowing)
Manual conversion from larger to smaller type:

```java
double doubleNum = 100.99;
int num = (int) doubleNum;  // double to int (manual) - truncates to 100
```

:::
