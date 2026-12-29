# Operators and literals

## Built-in operators

The frontend supports arithmetic, comparisons, logical and bitwise
expressions, assignments, member access, calls, indexing, and slicing. The Go
backend provides the generated operation where the Glang type checker allows
it. Pointer arithmetic is not supported.

## `sizeof(Type)`

`sizeof(Type)` returns the generated Go representation's size in bytes as an
`ulong`. It supports primitive, pointer, array, slice, tuple, struct, union,
enum, hashmap, function, and generic types:

```glang
ulong integer_size = sizeof(int);
ulong point_size = sizeof(Point);
ulong slice_header_size = sizeof(int[]);
```

The value follows Go's target architecture and layout rules; it is not a
promise of C or C++ ABI layout. In generated code the compiler uses
`unsafe.Sizeof` on a zero value of the requested type.

Use parentheses to make mixed expressions clear:

```glang
bool valid = (count >= 0) && (count < limit);
```

## Custom operators

Custom operators are ordinary Glang functions selected by attributes. Quote
the operator token with backticks in its declaration; use the token normally
at the call site:

```glang
struct Point {
    int x;
    int y;
}

[[infix_operator]]
Point `+`(Point left, Point right) =>
    Point{left.x + right.x, left.y + right.y};

void main() {
    Point result = Point{1, 2} + Point{3, 4};
}
```

The operator categories are `[[infix_operator]]`, `[[prefix_operator]]`,
`[[postfix_operator]]`, `[[assign_operator]]`, and `[[index_operator]]`.
Assignment operators receive a mutable pointer to the left-hand value:

```glang
[[assign_operator]]
void `+=`(Point* left, Point right) {
    *left = *left + right;
}
```

The compiler resolves custom operators from the declarations in imported
modules. `[[no_custom_operators]]` disables lookup in supported declaration
contexts.

## String concatenation

String `+` and `+=` are defined by the Glang `std.string` module, not by a
compiler-specific string concatenation rule:

```glang
import std.string;

void main() {
    std::string message = "hello";
    message += ", Glang";
    std::string combined = message + "!";
}
```

Import `std.string` whenever these operators are needed. The module implements
`+` as an infix operator and `+=` as a custom assignment operator.

## Filesystem path join

`std.fs.path` declares `/` as an infix path-joining operator:

```glang
import std.fs.path;

std::string output = "build" / "result.txt";
```

It delegates to Go's `filepath.Join`.

## User-defined literal suffixes

`[[user_literal]]` associates a suffix with a conversion function:

```glang
struct Meters {
    double value;
}

[[user_literal]]
Meters m(double value) => Meters{value: value};

void main() {
    Meters distance = 12.5m;
}
```

The suffix token is resolved to the corresponding declared function. Only
literal forms supported by the lexer can use a suffix.

## Not built-in syntax

Arrow function types `(Args) -> Result`, the alternate range-loop form
`for (item in values)`, and the `|>` pipeline operator are not supported by
the current parser. Arrow lambda expressions remain supported, but are not
function type declarations. See
[Functions and generics](functions-and-generics.md).
