# Current limitations

Glang is experimental. Parsing, type checking, Go code generation, standard
library coverage, and the language server do not have identical feature
coverage. A construct may be recognized by the frontend and still fail during
Go generation or `go fmt`.

## Language and backend

- The backend emits Go source and uses `go fmt` and `go build`. There is no
  current C++ code-generation backend.
- Tuple numeric-field access is supported; tuple/struct structural-binding
  statements are not implemented by Go code generation.
- Integer literals currently support decimal digits and `_` separators.
  Hexadecimal, binary, octal, and exponent forms are not currently tokenized
  as numeric literals.
- The colon form `for (item : values)` is the supported range-for syntax.
  The alternate `for (item in values)` form is rejected.
- Function types use C-style declarators such as `int (*callback)(int)`.
  Arrow-style function types such as `(int) -> int` are unsupported. Arrow
  lambda expressions are a separate feature.
- Variadic function parameters are represented as slices. Heterogeneous
  values use `std::any ... values`; generic type packs and call-site spreading
  are not supported.
- Go's generated runtime implements selected compiler intrinsics for slices,
  equality, maps, and panic/exit. Not every operation is emitted solely from
  Glang library code.
- Inline Go is backend-specific and bypasses Glang type checking.

## Interoperability and safety

- General C and C++ ABI interoperability is not provided by the Go backend.
- Raw pointers have no borrow checker or lifetime analysis. Slices do not own
  or keep their backing storage alive.
- Do not assume that frontend acceptance guarantees equivalent Go semantics;
  inspect generated output and run `nob test` for the revision in use.
- Generated Go names and runtime helpers are not a stable ABI.

## Standard library

- The source library currently covers strings, formatting, symbols, basic
  containers, options/results, math helpers, paths, and file operations. It
  is not a full Go standard-library port.
- `std.time`, `std.async`, reflection modules, and several historical
  `std.*` modules are not present in the current `std/` tree.
- Filesystem operations wrap Go `os` and `filepath` functions through typed
  inline Go expressions. They return `std::Result<T>`; callers should handle
  errors rather than assume success.
- String indexing/slicing uses byte offsets. String iteration decodes
  Unicode code points; these are different indexing units.

## Tooling

- The compiler executable is a C++20 program and needs the external `lsp`
  dependency configured by the build helper.
- Go must be installed and available on `PATH`.
- The current test runner has no test filtering, package manager, or
  per-test timeout.

Treat documentation and APIs as revision-specific. See
[Build from source](build-from-source.md) and
[CLI, tests, and editor support](toolchain.md).
