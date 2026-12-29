# Getting started

This guide covers a single-source-file workflow. Glang translates `.g` source
to Go; the Go toolchain formats and builds the generated source. The compiler
itself is a C++20 program.

## Requirements

- A built `gcli` compiler. See [Build from source](build-from-source.md).
- Go installed and available as `go` on `PATH`.
- The Glang source tree, including its `std/` directory, when using the
  standard library.

## Create a program

Save this as `hello.g`:

```glang
import std.assert;
import std.print;
import std.string;

int square(int value) => value * value;

void main() {
    std::string message = std::format("hello, {}", "Glang");
    std::println("{}; square(6) = {}", message, square(6));
    assert(square(6) == 36, "square");
}
```

Declarations use explicit types at function boundaries. `=>` defines a
single-expression function body. Imports use dotted module paths, and
`std.string` supplies string operators and helpers.

## Build, inspect, and run

```console
gcli build hello.g -o hello
```

The compiler emits Go source beside the output, runs `go fmt` on it, then
invokes `go build`. On Windows, execute `hello.exe`.

To keep generated Go source without building an executable:

```console
gcli build hello.g --go -o hello.go
```

The generated file is formatted with `go fmt`. To print generated source to
standard output, use `--go --stdout`. Generated Go names and runtime helpers
are implementation details and are not a stable interface.

Run a source file directly:

```console
gcli run hello.g
```

`gcli run` generates temporary Go source, formats it, and delegates execution
to `go run`.

## Compile a program with `nob`

From the compiler repository root:

```console
g++ -std=c++20 -I./include -o build/nob.exe nob.cpp
.\build\nob.exe build --glang
.\build\nob.exe test
```

The helper builds `gcli` and runs the repository regression suite. See
[Build from source](build-from-source.md) and
[CLI, tests, and editor support](toolchain.md).

## Common problems

- `gcli` cannot find a module: check the dotted import path and that the
  compiler can locate the corresponding `.g` file in the project or bundled
  standard library.
- `go` is not found: install Go and add its `bin` directory to `PATH`.
- `go fmt` or `go build` reports an error in generated source: preserve the
  generated `.go` file and report the Glang input and compiler revision.
- A Glang construct is accepted by parsing but rejected during code generation:
  backend support is incomplete; see [Limitations](limitations.md).

Glang is experimental. Keep the compiler revision and Go version recorded for
reproducible builds.
