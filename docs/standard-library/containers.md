# Containers and iteration

The standard containers are Glang modules under `std/container/`. Import the
specific module or `std.container` to load the container family.

## Built-in fixed arrays and slices

Glang has built-in fixed arrays (`T[N]`) and slices (`T[]`):

```glang
int[3] values = [4, 5, 6];
int[] middle = values[1..3];
int second = middle[0];
```

Arrays and slices use zero-based indexing. `std.index` defines generic slice
index operators; the Go backend emits Go indexing and slice expressions.
Slices are views and do not own their backing storage.

## `std::Array<T, N>`

`std::Array<T, N>` wraps a fixed-size Glang array:

```glang
import std.container.array;

std::Array<int, 3> values = std::Array<int, 3>::new();
values.set(0, 10);
int first = values.get(0);
```

The source API includes `new`, `length`, `size`, `is_empty`, `get`, `set`,
and `iter`. `get` and `set` check bounds and use the standard panic helper for
an invalid index.

## `std::List<T>`

`std::List<T>` stores a dynamic slice:

```glang
import std.container.list;
import std.option;

std::List<int> values = std::List<int>::new();
values.push(10);
values.push(20);
std::Option<int> last = values.pop();
```

The source API includes `new`, `length`, `size`, `is_empty`, `push`, `get`,
`pop`, `clear`, and iteration. `pop` returns `std::Option<T>` so an empty list
is distinguishable from a stored zero value.

## Set, stack, and queue

| Type | Operations | Removal/lookup result |
|---|---|---|
| `std::Set<T>` | `new`, `add`, `contains`, `length`, `size`, iteration | `contains` returns `bool`; duplicate values are not added. |
| `std::Stack<T>` | `new`, `push`, `pop`, `top`, `clear`, `size`, `is_empty`, iteration | `pop` and `top` return `std::Option<T>`. |
| `std::Queue<T>` | `new`, `enqueue`, `dequeue`, `front`, `clear`, `size`, `is_empty`, iteration | `dequeue` and `front` return `std::Option<T>`. |

The set uses the compiler's equality helper to compare elements. Stack and
queue are implemented using the list module.

## Hashmaps

`Value[Key]` is built into the language; it is not a `std::Map` type:

```glang
import std.container.map;

int[std::string] scores = [:];
scores.set("Glang", 42);
int value = scores.get("Glang");
bool found = scores.contains("Glang");
```

The built-in indexing form returns a tuple `(value, found)`:

```glang
auto lookup = scores["Glang"];
int value = lookup.0;
bool found = lookup.1;
```

Map literals use `[key: value]`; `[:]` creates an empty map. Helpers include
`set`, `get`, `contains`, `remove`, `size`, and `iter`. Map iteration produces
`std::Pair<Key, Value>` entries; order is unspecified.

The compiler emits runtime support for map storage, lookup, deletion, and key
iteration. Structural equality and hashing are available for supported
aggregate keys.

## Pair and tuple values

`std::Pair<First, Second>` provides named `first` and `second` fields and a
`pair(first, second)` helper. Tuples provide anonymous fixed-shape values
accessed by numeric fields (`.0`, `.1`). Tuple destructuring is not currently
supported by Go code generation.

## Iterator protocol

The standard iterator stores a slice and a current index. The protocol is:

- Iterable values expose `iter()`.
- An iterator exposes `has_next()` and `next()`.
- Range-for uses `for (Type item : iterable)`.

The library implements iteration for built-in arrays/slices, strings,
`std::Array`, lists, sets, stacks, queues, and hashmaps. String iteration
produces Unicode code points; string indexing continues to use byte offsets.
The alternate `for (item in iterable)` syntax is rejected.
