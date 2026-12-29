# Time and dates

The current `std/` source tree does not contain a `std.time` module. APIs
described in older time/date documentation are not available in the current
Go-backend standard library.

Glang also has no built-in `time_t` type. If an application needs time
operations, it must currently use a Glang module that is present in the
project or a narrowly scoped inline Go expression through `std.low`. Inline
Go is Go-specific and is not type-checked by Glang.

This page is retained in the navigation so that the unavailable area is
explicit rather than implying that a stale API exists. Check the repository's
`std/` directory for the exact modules shipped with a particular revision.
