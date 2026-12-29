# Async and coroutines

Asynchronous functions and coroutine execution are **not implemented by the
current Go backend**. The historical C++ coroutine design does not apply to
generated Go programs, and there is no `std.async` module in the current
standard library.

Do not rely on older examples that use `[[async]]`, `await`, C++ `Task<T>`, or
an asynchronous `main`. Those examples describe a previous backend and are
not part of the current language contract.

For synchronous work, use ordinary functions and Go-backed filesystem
operations in `std.fs`. Concurrency primitives and asynchronous I/O should be
treated as unavailable until a Go-native API is added and covered by the
repository tests.

See [Current limitations](../limitations.md) for the backend status.
