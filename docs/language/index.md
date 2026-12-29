# The Glang language

Glang is a statically typed, C-like language with a Go source backend. The
compiler frontend is written in C++; it parses and type-checks Glang, emits Go
source, and relies on the Go toolchain to format and build the result.
Standard-library modules are primarily authored in Glang.

## Compilation model

1. The lexer turns `.g` text into tokens and records source locations.
2. The parser builds declarations, types, statements, and expressions.
3. Module loading and type checking resolve imports, overloads, and generic
   specializations.
4. The Go backend writes a generated `package main` source file.
5. `go fmt` formats generated source; `go build` or `go run` invokes the Go
   compiler.

Generated names and internal runtime helpers are not a stable ABI. Some
frontend constructs are not yet supported by Go code generation; see
[Limitations](../limitations.md).

## A first example

```glang
import std.assert;
import std.print;
import std.string;

struct Point {
    int x;
    int y;
}

int sum(Point point) => point.x + point.y;

void main() {
    Point point = Point{x: 20, y: 22};
    std::println("sum = {}", sum(point));
    assert(sum(point) == 42, "point sum");
}
```

Save this as `main.g`, then build with `gcli build main.g -o main`.
`std.string` defines the string concatenation operators; importing it makes
them available.

## Language guides

- [Lexical structure](lexical-structure.md): comments, identifiers, literals,
  declarations, and imports.
- [Types and data](types.md): scalars, structs, tagged unions, enums, tuples,
  pointers, arrays, slices, and hashmaps.
- [Functions and generics](functions-and-generics.md): overloads, UFCS,
  function pointers, closures, templates, and slice-based variadics.
- [Control flow](control-flow.md): conditionals, switch, loops, iteration,
  `break`, `continue`, and `defer`.
- [Operators](operators.md): built-in expressions, custom operators, string
  operators, and literal suffixes.
- [Memory](memory.md): Go-backed values, pointers, slices, and lifetime
  responsibilities.
- [Attributes](attributes-and-reflection.md): compiler attributes and
  user-defined literal conversions.

The [standard-library overview](../standard-library/index.md) explains the
modules currently shipped under `std/`.
