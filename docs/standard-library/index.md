# Standard library

The current standard library lives in the repository's `std/` directory and
is imported with dotted module names. Most APIs are Glang source; a small
number of runtime and operating-system operations use compiler intrinsics or
typed inline Go.

## Module index

| Import | Contents |
|---|---|
| `std.any` | The `std::any` value type used for heterogeneous values. |
| `std.assert` | `assert(condition)` and `assert(condition, message)`. |
| `std.panic` | Panic helpers and typed panic-value behavior. |
| `std.print` | `std::format` and `std::println` with sequential `{}` placeholders. |
| `std.string` | String search, trim, case conversion, replacement, split/join, iteration, and custom `+`/`+=`. |
| `std.string_builder` | Mutable `std::StringBuilder`. |
| `std.symbol` | `std::symbol`, parts, membership, conversion, and first/last access. |
| `std.iter` | `std::Iterator<T>` and iteration over arrays and slices. |
| `std.container` | Imports the array, list, map, pair, set, stack, and queue modules. |
| `std.container.array` | Fixed-size `std::Array<T, N>`. |
| `std.container.list` | Dynamic `std::List<T>` backed by a slice. |
| `std.container.map` | Helpers for the built-in `Value[Key]` hashmap. |
| `std.container.pair` | `std::Pair<First, Second>` and `pair(...)`. |
| `std.container.set` | Unique-value `std::Set<T>`. |
| `std.container.stack` | LIFO `std::Stack<T>`. |
| `std.container.queue` | FIFO `std::Queue<T>`. |
| `std.option` | Tagged `std::Option<T>`, `some`, `none`, and unwrapping helpers. |
| `std.result` | Tagged `std::Result<T>`, `ok`, `err`, and result helpers. |
| `std.math` | Generic arithmetic helpers such as `abs`, `min`, `max`, `clamp`, `sqrt`, `pow`, and `factorial`. |
| `std.fs` | Convenience file and path APIs with `std::Result<T>` errors. |
| `std.fs.file` | File read/write/append/remove, directory creation, file-kind queries, and line helpers. |
| `std.fs.path` | Path operations and string `/` joining. |
| `std.low` | `std::asm` and typed `std::low::asm<T>` for inline Go. |

Modules such as `std.time`, `std.async`, `std.reflect`, and historical
`std.algo` modules are not included in the current source tree.

## Import examples

```glang
import std.assert;
import std.container.list;
import std.print;
import std.string;

void main() {
    std::List<int> values = std::List<int>::new();
    values.push(42);
    std::println("value = {}", values.get(0));
    assert(values.size() == 1, "list size");
}
```

An import loads the module's source and its imports. A module import does not
configure a project manifest or a third-party Go package. See
[Source files and imports](../projects.md).

## Guides

- [Containers and iteration](containers.md)
- [Strings, formatting, and files](strings-and-io.md)
- [Time and dates](time.md) (not implemented in the current standard library)
- [Go inline source](../native-interop.md)

The `.g` declarations in the matching source module are the exact API
reference for a particular compiler revision.
