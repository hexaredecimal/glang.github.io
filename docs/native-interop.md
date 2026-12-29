# Go backend and interoperability

Glang source currently compiles to Go. The older C++ interop model is not
available in this backend: Glang does not emit C++ declarations, accept native
C++ headers into the generated program, or provide a general C ABI bridge.

## Inline Go

For operations that cannot yet be expressed in Glang, import `std.low` and use
one of its two source-level escape hatches:

```glang
import std.low;

int byte_length(std::string value) =>
    std::low::asm<int>("int32(len(value))");

void initialize() {
    std::asm("_ = 1");
}
```

`std::low::asm<T>("...")` emits the literal contents as a Go expression and
uses `T` as the Glang result type. `std::asm("...")` emits Go statements in
the current function. The argument must be a string literal.

Inline source is copied into generated Go. It is not parsed or type-checked by
Glang; Go reports invalid syntax, names, imports, and type mismatches when the
generated source is formatted or built. Keep inline blocks small and prefer a
normal Glang function around them so the rest of the application remains
editable and type-checked.

## Runtime package imports

The backend adds Go imports required by compiler/runtime features and the
standard library. For example, formatted output uses `fmt`, filesystem
operations use Go's `os` and `filepath` APIs, and structural equality may use
`reflect`. These imports are generated implementation details.

The compiler does not currently configure arbitrary Go modules for Glang
source or expose a general mechanism for declaring Go package imports from
ordinary Glang code. Inline Go that names an unavailable package will fail
during Go formatting or compilation.

## Function pointers

C-style function pointer declarators are supported as Glang callable values:

```glang
int double_value(int value) => value * 2;

void main() {
    int (*transform)(int) = double_value;
    int result = transform(21);
}
```

Variadic function pointer parameters use the language's slice-based variadic
representation, not Go's variadic call syntax. This is not a native C callback
ABI guarantee.

## Boundaries

Do not pass Glang pointers or structs to C/C++ libraries as if their layout or
calling convention were guaranteed. The current generated program is Go code,
and inline Go is the only supported source-level escape hatch described here.
See [Current limitations](limitations.md).
