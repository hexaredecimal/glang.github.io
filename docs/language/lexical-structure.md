# Lexical structure

## Files, names, and whitespace

Glang source files conventionally use the `.g` extension. Identifiers start
with an ASCII letter or `_`; subsequent characters may also include digits.
Whitespace separates tokens. The lexer supports line comments, block comments,
and documentation comments:

```glang
// A line comment
/* A block comment */
/// Documentation for editor tooling
```

Documentation comments do not change runtime behavior.

## Numeric literals

Integer literals are decimal. `_` can visually group digits and is removed
when the token is parsed:

```glang
int count = 1_000_000;
int answer = 42;
double fraction = 12.5;
```

The current lexer does not support hexadecimal, binary, octal, or exponent
notation as numeric literals. A letter sequence immediately after a number
is treated as a user-defined suffix, not a radix marker.

## Strings, characters, and booleans

Strings use double quotes and characters use single quotes. Common escapes
such as `\n`, `\t`, `\\`, and `\"` are decoded by the lexer. `true`, `false`,
and `nullptr` are literal values.

```glang
std::string message = "first line\nsecond line";
char newline = '\n';
bool ready = true;
int* empty = nullptr;
```

`std::string` is emitted as a Go `string`; `char` is represented as a Go
`rune`. String indexing and slicing are byte-offset based, while standard
string iteration decodes Unicode code points.

## Symbol literals and suffixes

The `std::symbol` library provides colon-delimited literals:

```glang
import std.symbol;

std::symbol query = :users, name, email:;
```

Parts are separated by whitespace, so punctuation remains attached to a
part. For example, the first part above is `users,`.

A numeric, string, or character literal may have a suffix if a corresponding
function is declared with `[[user_literal]]`. See
[Operators and literals](operators.md).

## Declarations and attributes

```glang
int value = 42;
int square(int input) => input * input;

[[private]]
int internal_value() => 1;
```

Struct, enum, union, type-alias, and function declarations follow the forms
shown in [Types and data](types.md). Attribute syntax accepts single or double
brackets; current examples use `[[...]]`. Attribute support depends on the
attribute and declaration kind.

## Imports

Dotted import paths map to `.g` source paths:

```glang
import std.string;
import std.fs.path;
import std.container.list: List;
```

For example, `std.fs.path` resolves to `std/fs/path.g`. See
[Source files, modules, and imports](../projects.md) for lookup and module
organization.
