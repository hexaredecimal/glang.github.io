# Source files, modules, and imports

The current compiler workflow is source-file based. `gcli build` and
`gcli run` accept a `.g` entry file; project manifests such as `glang.toml`
are not implemented.

## Organize source

Use a `.g` file for each module and keep imports near the top of the file:

```text
hello/
  main.g
  greeting.g
```

`greeting.g`:

```glang
std::string greeting(std::string name) =>
    "hello, " + name;
```

`main.g`:

```glang
import std.assert;
import std.string;
import greeting;

void main() {
    assert(greeting("Glang") == "hello, Glang", "module import");
}
```

Compile the entry file from a directory where the compiler can resolve the
local module:

```console
gcli build main.g -o hello
```

## Dotted module names

A dotted path maps to directories and a `.g` file. For example,
`import std.fs.file;` refers to `std/fs/file.g`; `import app.routes;` refers to
`app/routes.g`. The compiler recursively loads imported modules and checks
their declarations together with the entry source.

The standard library is distributed in the repository's `std/` directory.
Keep that directory accessible to the compiler when building outside the
repository. Module lookup is based on the source/import location and the
compiler's standard-library search paths; this revision does not provide
configurable project include directories or a dependency manifest.

## Selective imports

An import may name selected declarations:

```glang
import std.container.list: List;
```

Operator declarations from an imported module are made available through the
module's imported declarations; they are not named in an import list. Import
`std.string` when using Glang's standard string concatenation operators.

## Practical guidance

- Prefer one clear entry point with `void main()` or `int main()`.
- Keep reusable functions and types in nearby `.g` modules.
- Build from a predictable working directory when using relative runtime file
  paths.
- Use `gcli build FILE --go -o FILE.go` to inspect the formatted Go output.

The compiler currently does not resolve third-party package dependencies or
configure Go modules for Glang source imports. Inline Go may refer to Go
packages that the backend includes, but it does not add arbitrary Go module
dependencies.
