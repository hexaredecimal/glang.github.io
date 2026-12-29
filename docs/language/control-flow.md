# Control flow

Glang provides `if`, `switch`, `while`, `do ... while`, C-style `for`, and
colon-based range `for`.

## Blocks and conditionals

Braces define a block. Conditions are parenthesized:

```glang
if (ready) {
    start();
} else {
    stop();
}
```

`if` may also be used as an expression. Branch blocks use `yield` to provide a
value:

```glang
int magnitude = if (value < 0) {
    yield -value;
} else {
    yield value;
};
```

Prefer an explicit `else` when a value is needed on both paths.

## `switch`

`switch` is available as a statement or expression. It supports ordinary
values, enum members, tagged-union alternatives, and `std::symbol` literals:

```glang
struct Text {}
struct Count { int value; }
union Value { Text, Count };

int describe(Value value) =>
    switch (value) {
        case Text{} -> 0
        case Count count -> count.value
    };
```

An unhandled value without a `default` can leave a switch expression without
a selected result; do not assume the compiler proves exhaustive matching.
Numeric range patterns and advanced pattern forms are not part of the current
documented backend contract.

## Loops

```glang
for (int index = 0; index < 10; index += 1) {
    if (index == 2) {
        continue;
    }
    if (index == 8) {
        break;
    }
}

int count = 0;
while (count < 3) {
    count += 1;
}

do {
    count -= 1;
} while (count > 0);
```

Range-based loops use a colon:

```glang
int[3] values = [10, 20, 30];
int total = 0;
for (int value : values) {
    total += value;
}
```

`for (value in values)` is not valid Glang syntax. Range iteration is
implemented for built-in arrays/slices/strings and standard iterable
containers. Iterable values provide `iter()`; iterators provide `has_next()`
and `next()`.

`break` and `continue` apply to the innermost loop.

## `defer`

`defer statement;` schedules work until the current function returns.
Multiple deferred calls follow Go's last-in-first-out ordering:

```glang
void close_resource(Resource* resource) {
    defer resource.close();
    use(resource);
}
```

`defer` is not a destructor system and does not provide ownership or lifetime
checking.

## Returns

`return` exits the current function and may carry a value. `main` can return
`void` or `int`; integer results are propagated by the generated Go entry
wrapper.
