# Memory and lifetime

Glang uses Go as its generated runtime, but exposes pointers, arrays, slices,
and mutable references in its source language. These features do not add a
borrow checker or static lifetime analysis. Treat every pointer and slice as
an explicit lifetime responsibility.

## Values and pointers

Scalars and structs are value types. `T*` is a pointer to `T`; `&value` takes
an address and `*pointer` dereferences it:

```glang
int value = 10;
int* pointer = &value;
*pointer = 11;
```

The compiler does not prove that a pointer is non-null or remains valid.
`nullptr` maps to Go's `nil`; compare pointers to `nullptr` before use when
they may be absent.

## Arrays and slices

`T[N]` is a fixed-size array and `T[]` is a slice. A slice references backing
storage rather than owning an independent copy:

```glang
int[4] values = [1, 2, 3, 4];
int[] view = values[1..3];
```

Do not let a slice outlive the storage it refers to. Slice indexing and
lengths are generated using Go operations, but the language has no ownership
tracking and raw pointer operations remain unsafe.

## Standard containers

The current list, set, stack, and queue modules are Glang implementations
using slices and other standard containers. Their copy and mutation behavior
is defined by their source implementation; do not assume a clone or deep-copy
operation unless the module provides one.

## Cleanup with `defer`

`defer` runs a statement when the enclosing function returns and runs deferred
statements in last-in-first-out order:

```glang
void use_resource(Resource* resource) {
    defer resource.release();
    resource.process();
}
```

It is a control-flow facility, not automatic destruction. It does not run
after process termination or make a dangling pointer safe.

## No ownership framework

The current standard-library tree does not include the historical
`Ref<T>`, `Weak<T>`, or `Owned<T>` APIs. Applications should not rely on
examples or documentation for those removed modules.

Practical rules:

- Keep ownership and release responsibilities explicit.
- Do not return a slice referring to a local array.
- Validate nullable pointers before dereferencing.
- Check `std::Option<T>` and `std::Result<T>` before unwrapping.
- Use `nob test` and inspect generated Go when lifetime assumptions matter.
