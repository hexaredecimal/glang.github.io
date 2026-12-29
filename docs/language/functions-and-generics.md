# Functions and generics

## Function declarations

A function declaration states its return type, name, and parameter types.
Bodies may be blocks or single expressions introduced by `=>`:

```glang
int add(int left, int right) => left + right;

int divide_or_zero(int numerator, int denominator) {
    if (denominator == 0) {
        return 0;
    }
    return numerator / denominator;
}
```

`main` may return `void` or `int`. Overloads can share a name when their
parameter types differ.

## Associated functions and UFCS

Functions may be declared with a qualified owner. A function whose first
parameter is a pointer to the owner can be called using member syntax:

```glang
struct Counter {
    int value;
}

Counter Counter::new(int initial) => Counter{value: initial};

void increment(Counter* self, int amount) {
    self.value += amount;
}

void main() {
    Counter counter = Counter::new(0);
    counter.increment(3);
}
```

Uniform Function Call Syntax (UFCS) resolves a compatible free function as a
receiver call. It does not create a separate runtime method mechanism.

## Function pointers and lambdas

Function pointer types use C-style declarators:

```glang
int double_value(int value) => value * 2;

void main() {
    int (*transform)(int) = double_value;
    int answer = transform(21);
}
```

Variadic function pointers use a trailing `...` in the declarator:
`int (*callback)(int, ...)`. Arrow-style function types such as
`(int) -> int` are not accepted.

Arrow lambda expressions are distinct from function types. A lambda can
capture local values:

```glang
void main() {
    int bias = 4;
    auto add_bias = { int value -> value + bias; };
    int result = add_bias(3);
}
```

The Go backend represents closures as Go function values. They are not native
C function pointers and do not provide C ABI interoperability.

## Generic functions and types

Generic parameter names appear in angle brackets:

```glang
T identity<T>(T value) => value;

void main() {
    int number = identity(42);
}
```

Generic structs and functions are specialized for concrete uses. Standard
containers demonstrate generic type arguments:

```glang
import std.container.array;

std::Array<int, 3> values = std::Array<int, 3>::new();
```

Const literal parameters can express compile-time values such as fixed
dimensions. The current implementation supports integer, boolean, and
character literal arguments where accepted by the declaration.

## Variadic parameters

A homogeneous variadic parameter is declared with an ellipsis after its type.
Inside the function, the values are a slice:

```glang
int sum(int initial, int ... values) {
    int result = initial;
    for (int value : values) {
        result += value;
    }
    return result;
}
```

For heterogeneous values, use `std::any ... values`:

```glang
import std.any;
import std.print;

void report(std::any ... values) {
    std::println("{}", values.length);
}
```

Callers pass ordinary comma-separated arguments; the compiler packs the tail
into a slice, including an empty slice when no values are supplied. Generic
type packs (`<T...>`) and call-site spreading (`values...`) are unsupported.

See [Types and data](types.md) for function pointers and
[Control flow](control-flow.md) for range iteration over slices.
