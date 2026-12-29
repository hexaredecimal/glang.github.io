# Attributes

Attributes annotate declarations and influence compiler behavior where the
current frontend or backend implements them. Both `[name]` and `[[name]]`
forms are accepted; examples use double brackets.

## Operator attributes

The operator attributes declare custom infix, prefix, postfix, assignment, or
index operators. Their declarations are ordinary functions; see
[Operators](operators.md) for complete examples, signatures, and import
behavior.

## User-defined literal conversion

`[[user_literal]]` marks a function that converts a literal with a matching
suffix:

```glang
[[user_literal]]
Meters m(double value) => Meters{value: value};
```

The lexer must support the literal form before the suffix can be resolved.

## Other compiler attributes

The current compiler recognizes attributes used for compiler/runtime
declarations, including `[[extern]]`, `[[core]]`, `[[private]]`, and
`[[no_custom_operators]]`, alongside operator and literal attributes. Their
behavior is specific to the declaration and generated Go backend. In
particular, `[[extern]]` is not a general C/C++ or arbitrary Go FFI facility.

## Reflection and custom metadata

The current `std/` source tree does not provide the historical
`std.reflect.attributes` runtime-reflection module. Do not expect arbitrary
attributes to generate routing, serialization, or runtime metadata. Use
ordinary Glang declarations until a supported metadata API is added.

For Go-specific operations, use `std.low::asm<T>` or `std::asm` only when a
normal Glang implementation is unavailable; see
[Go backend and interoperability](../native-interop.md).
