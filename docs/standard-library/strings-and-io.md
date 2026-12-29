# Strings, formatting, and files

## `std::string`

`std::string` is emitted as Go's built-in `string`. Import `std.string` for
source-level string functions and custom concatenation operators:

```glang
import std.string;

std::string greeting = "hello";
greeting += ", Glang";
std::string message = greeting + "!";
```

The module defines the custom infix `+` and assignment `+=` operators. These
are Glang library functions, not compiler-specific string concatenation.

### String operations

The current API includes:

| Function | Purpose |
|---|---|
| `length(value)` | Return the byte length. |
| `is_empty(value)` | Test whether the string is empty. |
| `contains(value, part)` | Search for a substring. |
| `has_prefix(value, prefix)` | Test a prefix. |
| `has_suffix(value, suffix)` | Test a suffix. |
| `trim(value)` | Trim leading and trailing whitespace. |
| `to_lower(value)` / `to_upper(value)` | Convert Unicode code points using Go Unicode helpers. |
| `replace(value, old, new)` | Replace occurrences of a substring. |
| `split(value, separator)` | Return a `std::string[]`. |
| `join(values, separator)` | Join a string slice. |
| `iter(value)` | Iterate Unicode code points as `char`. |

Many functions are also exposed as associated calls such as
`std::string::trim(value)`. String indexing and slice bounds are byte
offsets; iterate over the string when code-point traversal is required.

## `std::StringBuilder`

Import `std.string_builder` for a mutable builder:

```glang
import std.string_builder;

std::StringBuilder builder = std::StringBuilder::new();
builder.append("hello");
builder.append_line("Glang");
std::string output = builder.to_string();
builder.clear();
```

The API includes `append`, `append_line`, `clear`, `length`, `is_empty`, and
`to_string`.

## Formatting and output

`std.print` exposes `std::format` and `std::println`:

```glang
import std.print;

std::string message = std::format("{} {}", "answer", 42);
std::println("{}", message);
```

Each `{}` consumes the next heterogeneous `std::any` argument and renders it
with Go's `fmt.Sprint`. A placeholder without a corresponding argument stays
as `{}`; extra arguments are ignored. This is intentionally a small format
syntax, not Go's full `fmt` formatting language.

## Symbols

`std.symbol` defines `std::symbol` as a source struct containing
`std::List<std::string>` parts. A literal such as `:user, email:` splits on
whitespace and keeps punctuation attached. The API includes `size`, `length`,
`is_empty`, `part`, `contains`, `to_string`, `first`, and `last`. The type can
be matched as a literal in `switch`.

## Files and paths

`std.fs` exposes file helpers returning `std::Result<T>`:

| Function | Result |
|---|---|
| `read_file(path)` | `Result<string>` |
| `write_file(path, content)` | `Result<bool>` |
| `append_file(path, content)` | `Result<bool>` |
| `remove_file(path)` | `Result<bool>` |
| `create_dir(path)` | `Result<bool>` |
| `exists(path)`, `is_file(path)`, `is_dir(path)` | `Result<bool>` |
| `read_lines(path)` | `Result<string[]>` |
| `write_lines(path, lines)` | `Result<bool>` |

`std.fs.file` contains the file implementation; `std.fs` forwards convenience
calls. Handle errors with `is_ok`, `is_err`, `unwrap`, or a `switch` over the
tagged result. Avoid unwrapping a result until success is known.

`std.fs.path` provides `clean`, `join`, `file_name`, `parent`, `extension`,
`is_absolute`, and the custom string `/` join operator:

```glang
import std.fs.path;

std::string path = "build" / "output.txt";
```

Filesystem calls are implemented in Glang around typed inline Go expressions
that call Go's `os` and `filepath` APIs. Relative paths are resolved from the
process working directory.
