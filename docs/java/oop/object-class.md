---
sidebar_position: 5
---

# Object Class

:::info `Object` Class

- The `Object` class is the root class of all classes in Java.
- Every class in Java implicitly extends the `Object` class unless explicitly specified otherwise.
- Commonly used methods include `toString()` and `equals()`.
  :::

## toString() Method

- The `toString()` method returns a string representation of the object.
- By default, it returns the class name followed by the `@` symbol and the hash code of the object.
- It is often overridden to provide a meaningful string representation of the object.

```java
class Example {
    int id;
    String name;

    Example(int id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public String toString() {
        return "Example{id=" + id + ", name='" + name + "'}";
    }
}

public class Main {
    public static void main(String[] args) {
        Example example = new Example(1, "Test");
        System.out.println(example); // Outputs: Example{id=1, name='Test'}
    }
}
```

## equals() Method

- The `equals()` method is used to compare two objects for equality.
- By default, it compares object references (same as `==`).
- It should be overridden to compare the actual content of objects.

```java
class Example {
    int id;
    String name;

    Example(int id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Example example = (Example) obj;
        return id == example.id && name.equals(example.name);
    }
}

public class Main {
    public static void main(String[] args) {
        Example e1 = new Example(1, "Test");
        Example e2 = new Example(1, "Test");
        System.out.println(e1.equals(e2)); // Outputs: true
    }
}
```

## hashCode() Method

- Returns an integer hash code value for the object.
- If `equals()` is overridden, `hashCode()` should also be overridden.
- Objects that are equal must have the same hash code.

```java
@Override
public int hashCode() {
    return Objects.hash(id, name);
}
```

## Other Object Methods

| Method        | Description                                           |
| ------------- | ----------------------------------------------------- |
| `clone()`     | Creates a copy of the object                          |
| `getClass()`  | Returns the runtime class of the object               |
| `finalize()`  | Called by garbage collector before object destruction |
| `notify()`    | Wakes up a single waiting thread                      |
| `notifyAll()` | Wakes up all waiting threads                          |
| `wait()`      | Causes the current thread to wait                     |
