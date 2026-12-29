# Download Glang

## Source and releases

- [Glang source repository](https://github.com/hexaredecimal/glang)
- [Download the current source as ZIP](https://github.com/hexaredecimal/glang/archive/refs/heads/main.zip)
- [Download the current source as tar.gz](https://github.com/hexaredecimal/glang/archive/refs/heads/main.tar.gz)
- [Browse releases](https://github.com/hexaredecimal/glang/releases)

The current distribution is source-first. Check the Releases page for a
versioned compiler binary; do not assume that `main` or an archive contains a
prebuilt `gcli`.

## Build requirements

The compiler frontend and `nob` build helper are C++20 programs. The compiler
generates Go source, so install a Go toolchain as well. Building the CLI also
requires the external `lsp` headers and library used by the language-server
implementation; these are not vendored.

See [Build from source](build-from-source.md) for platform notes and
[Getting started](getting-started.md) for a first program. Glang is
experimental; use a tagged source revision or commit hash for reproducibility.

## License

Glang's license is included in the repository as [LICENSE](https://github.com/hexaredecimal/glang/blob/main/LICENSE).
Read it before redistributing binaries or incorporating the compiler into
another project.
