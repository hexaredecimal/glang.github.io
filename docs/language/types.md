# Types and data

Glang is statically typed. Function parameters and aggregate fields have
declared types; `auto` infers a local type from its initializer.

## Scalar types

| Glang type | Generated Go representation |
|---|---|
| `bool` | `bool` |
| `char` | `rune` |
| `uchar` | `uint8` |
| `short`, `ushort` | `int16`, `uint16` |
| `int`, `uint` | `int32`, `uint32` |
| `long`, `ulong` | `int64`, `uint64` |
| `float`, `double` | `float32`, `float64` |
| `std::string`, `std::any` | `string`, `any` |
| `void` | no result value |

`auto` is supported for initialized local variables; it is not a standalone
runtime type. Integer literals are decimal with optional digit separators.
See [Lexical structure](lexical-structure.md).

```glang
int count = 10;
const int limit = 100;
auto fraction = 0.75;
std::string label = "Glang";
```

## Type aliases

Aliases give an existing type another source-level name:

```glang
type UserId = int;

UserId current = 42;
```

Aliases do not introduce a distinct runtime representation.

## Structs

Structs are value aggregates. Fields may be initialized positionally or by
name; omitted fields receive their declared default or the type's zero value.

```glang
struct Point {
    int x;
    int y;
}

Point origin = Point{x: 0, y: 0};
Point next = Point{3, 4};
```

Glang does not synthesize constructors or destructors. Use an ordinary
associated function such as `Point::new(...)` when construction needs logic.

## Tagged unions and enums

`union` declares tagged alternatives. The active alternative is selected by
initialization and can be matched with `switch`:

```glang
struct Text {}
struct Number { int value; }
union Value { Text, Number };

int classify(Value value) =>
    switch (value) {
        case Text{} -> 0
        case Number number -> number.value
    };
```

An `enum` declares named values:

```glang
enum State { Waiting, Running, Finished }

State current = State::Running;
```

Enums are represented as integer-backed Go values. `switch` can use enum
members and tagged-union alternatives.

## Tuples

Tuples have fixed, heterogeneous element types and numeric field access:

```glang
(int, bool) result = (42, true);
int value = result.0;
bool valid = result.1;
```

Tuple numeric access is supported by the current Go backend. Structural
binding statements such as `auto (value, valid) = result;` are not currently
implemented in code generation.

## Pointers, arrays, and slices

```glang
int[3] fixed = [10, 20, 30];
int* first = &fixed[0];
int[] view = fixed[1..3];
```

- `T*` is a raw pointer.
- `T[N]` is a fixed-size array.
- `T[]` is a slice.
- `value[start..end]`, `value[..end]`, and `value[start..]` form slices.
- Indexing follows Go bounds behavior for generated arrays and slices; pointer
  validity and slice lifetime remain the programmer's responsibility.

String slicing uses byte offsets. The standard library's string iterator
produces Unicode code points.

## Hashmaps

The compiler provides `Value[Key]` as a hashmap type. Map literals use
`[key: value]`, and `[:]` creates an empty map:

```glang
int[std::string] scores = ["Glang": 10];
int[std::string] empty = [:];

auto lookup = scores["Glang"];
int score = lookup.0;
bool found = lookup.1;
```

Indexing returns `(value, found)` and does not insert a missing key.
`std.container.map` provides helpers such as `set`, `get`, `contains`,
`remove`, `size`, and iteration. Map iteration order is unspecified.

## Function pointers

Callable pointer types use C-style declarators, for example
`int (*callback)(int)`. Arrow-style function types such as `(int) -> int` are
not accepted; arrow syntax is reserved for lambda expressions.

See [Functions and generics](functions-and-generics.md) for callbacks,
closures, and variadic function pointers.
