# Examples

The compiler repository has small programs under `examples/` and focused
regressions under `tests/`. The runnable test suite is the most reliable
source of current syntax:

```console
nob test
```

## Core examples

| Source | Topics |
|---|---|
| [`examples/tagged_union.g`](https://github.com/hexaredecimal/glang/blob/main/examples/tagged_union.g) | Tagged unions, symbols, variadics, strings, containers, iteration, maps, results, and filesystem calls. |
| [`examples/linked_list.g`](https://github.com/hexaredecimal/glang/blob/main/examples/linked_list.g) | Structs, pointers, and linked data. |
| [`examples/file_read.g`](https://github.com/hexaredecimal/glang/blob/main/examples/file_read.g) | File access through the standard filesystem module. |
| [`examples/json_parser.g`](https://github.com/hexaredecimal/glang/blob/main/examples/json_parser.g) | A larger source-level parsing example. |

Build a standalone example from the repository root:

```console
gcli build examples/tagged_union.g -o build/tagged_union
```

Generated Go is formatted with `go fmt` before the Go toolchain builds it.
Examples in `examples/cui/` and `examples/workspace/` are larger integrations
and may require additional native dependencies or may track separate
experiments; they are not the minimal compiler smoke suite.

## Create a self-checking example

```glang
import std.assert;
import std.string;

struct Point {
    int x;
    int y;
}

void main() {
    Point point = Point{x: 2, y: 3};
    assert(point.x + point.y == 5, "point fields");
}
```

For code intended to prevent regressions, add it to `tests/` rather than
leaving it as an untracked demonstration. See
[CLI, tests, and editor support](toolchain.md).
