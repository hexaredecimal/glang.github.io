# Build from source

The repository's `nob.cpp` helper builds the compiler and runs regression
tests. The compiler frontend is C++; generated programs use the Go toolchain.

## Requirements

- A C++20-capable `g++`.
- Go, available as `go` on `PATH`.
- Git to clone the repository.
- The external `lsp` headers and library required by the CLI's language-server
  implementation. The dependency is not vendored.

The compiler is tested with Go as well as C++20. No C++26 compiler is needed
for Glang programs.

## Windows with MSYS2 MinGW64

Use the MSYS2 MinGW 64-bit shell. Ensure the `lsp` headers and library are
available in the paths expected by `nob.cpp`:

```text
C:\msys64\home\<username>\.local\include
C:\msys64\home\<username>\.local\lib
```

From the repository root:

```sh
mkdir -p build
g++ -std=c++20 -I./include -o build/nob.exe nob.cpp
./build/nob.exe build --glang
./build/nob.exe test
```

The compiler is written to `build/gcli.exe`. The test command rebuilds the
compiler test executable and runs every runnable case in `tests/`, the
expected-compile-failure cases in `tests/compile_fail/`, and the
`examples/tagged_union.g` smoke program.

## Linux and other POSIX systems

```sh
mkdir -p build
g++ -std=c++20 -I./include -o build/nob nob.cpp
./build/nob build --glang
./build/nob test
```

The helper expects `liblsp` in its configured local include and library
locations. If it is installed elsewhere, adjust the include and library paths
in the helper or use an equivalent direct C++20 compiler command with the
compiler sources listed in `nob.cpp`.

## Useful targets

```console
nob build --glang
nob test
```

`nob test` is the canonical regression command. It compiles each positive
`.g` test through `gcli`, which formats generated Go with `go fmt` and then
builds it with Go. It runs each resulting executable and confirms that files
under `tests/compile_fail/` fail compilation. See
[CLI, tests, and editor support](toolchain.md) for adding cases.
