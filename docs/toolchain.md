# CLI, tests, and editor support

## `gcli`

The current CLI provides `build` and `run` commands for source files, plus
language-server modes:

| Command | Behavior |
|---|---|
| `gcli build FILE -o OUTPUT` | Emit Go, run `go fmt`, and build an executable with Go. |
| `gcli build FILE --go -o OUTPUT.go` | Emit and format Go source without building an executable. |
| `gcli build FILE --go --stdout` | Write generated Go source to standard output. |
| `gcli run FILE` | Emit temporary Go, format it, and run it with `go run`. |
| `gcli run --lsp` | Start the language server. |
| `gcli run --stdio` | Start the language server over standard input/output. |

This revision does not implement `gcli init`, manifest-based builds, native
compiler flags, or package-manager commands. The CLI's project-mode branches
are not a substitute for file builds.

## Regression tests

From the compiler repository root, run:

```console
nob test
```

The command rebuilds the compiler test executable, then:

1. Compiles every top-level `tests/*.g` file.
2. Formats generated Go and builds it with Go.
3. Runs each test executable; tests use assertions to report behavior.
4. Verifies that every `tests/compile_fail/*.g` fixture is rejected.
5. Builds and runs `examples/tagged_union.g` as an integration smoke test.

Tests that create files use `build/tests/` so artifacts stay under the build
directory. Successful runs print `PASS` lines. Expected compile failures also
print diagnostics; they are successful test outcomes when the compiler exits
unsuccessfully.

### Add a regression test

- Put a self-contained executable test in `tests/` with a `.g` extension.
- Import the modules exercised by the test.
- Use `std.assert` to make the expected result explicit.
- Put syntax or type errors expected to be rejected in
  `tests/compile_fail/`.
- Run `nob test` before submitting a compiler or standard-library change.

The runner currently has no filtering, snapshot comparison, or isolated test
process timeouts. Avoid tests that depend on network access, user-specific
paths, or a particular filesystem layout.

## Language server

`gcli run --lsp` starts the language server. `gcli run --stdio` selects
standard input/output transport for editor clients. The CLI links an external
`lsp` development library; see [Build from source](build-from-source.md).
Supported language features may be less complete than the command-line
compiler.

## Troubleshooting

- Keep the generated Go file when investigating backend or Go compiler errors.
- `go fmt` errors indicate malformed generated Go and are distinct from a
  Glang parser/type-checker diagnostic.
- Use the exact source revision and Go version when reporting a failure.
- Missing Glang modules are source/module lookup problems; missing Go tools or
  imported Go packages are toolchain problems.
