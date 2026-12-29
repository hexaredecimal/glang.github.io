
<div class="glang-hero">
    <img src="assets/images/glang.png"/>
    <div>
        <h1>Glang</h1>
        <p><b>A small, statically typed, C-like language that compiles to native C++.</b></p>
        <p>
            Glang keeps familiar control flow and direct memory access while adding generics, UFCS, custom operators, closures, a growing standard library, typed metadata, and C++20 coroutine support.
        </p>
        <p>
            Glang is experimental: syntax and library APIs may change. The compiler currently emits C++26 and uses the host C++ compiler for native builds. Read <a href="/#limitations/">Current limitations</a> before relying on it for production work.
        </p>
    </div>
</div>

## Start here

| Goal | Guide |
|---|---|
| Install from source | [Downloads](downloads.md) and [Build from source](build-from-source.md) |
| Compile a first program | [Getting started](getting-started.md) |
| Organize source modules | [Source files and imports](projects.md) |
| Learn the syntax | [Language overview](language/index.md) |
| Browse current APIs | [Standard library](standard-library/index.md) |
| Run regression tests | [CLI and tests](toolchain.md) |

## Hello, Glang

```glang
import std.assert;
import std.print;
import std.string;

int square(int value) => value * value;

void main() {
   std::string message = std::format("Glang says: {}", square(6));
   std::println("{}", message);
   assert(square(6) == 36, "square");
}
```

Save this as `hello.g`, then build it with `gcli`:

```console
gcli build hello.g -o hello
```

The compiler emits Go source, runs `go fmt`, and invokes `go build`. Run
`hello.exe` on Windows or `./hello` on Unix-like systems. Use
`gcli build hello.g --go -o hello.go` to emit formatted Go without building an
executable.

## What the language includes

- C-like scalar types, structs, tagged unions, enums, tuples, pointers, arrays,
 slices, and compiler-provided hashmaps.
- Generic functions and containers, closures, C-style function pointers, and
 homogeneous or `std::any` variadic slices.
- UFCS, overloads, and explicit custom infix, prefix, postfix, assignment, and
 indexing operators.
- Colon-based range iteration, `switch`, and `defer`.
- A source standard library for strings, symbols, containers, options/results,
 basic math, formatting, files, and paths.
- A C++20 compiler frontend that generates Go; Go formats and builds the
 generated program.

## Project links

- [Source repository](https://github.com/hexaredecimal/glang)
- [Releases and binary assets](https://github.com/hexaredecimal/glang/releases)
- [Download source ZIP](https://github.com/hexaredecimal/glang/archive/refs/heads/main.zip)
- [Download source tarball](https://github.com/hexaredecimal/glang/archive/refs/heads/main.tar.gz)
- [License](LICENSE.md)

Glang is experimental. The [limitations page](limitations.md) documents
features from older backends that are not available in the current Go
implementation.
