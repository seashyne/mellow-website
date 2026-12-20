---
sidebar_position: 1
title: What is Mellow?
---

# What is Mellow

Mellow (MellowLang) is a **zero-Python, native-first programming language** built around one cohesive, single-level **Canonical Syntax** (`let`, `const`, `fn`, `:` + 4-space indentation, `#` comments) and a **Cranelift JIT/AOT machine-code backend** producing **~16.7 KB** standalone executables near Rust `-O` speed.

**MellowLang 3.4.0** is the current standard release.

Canonical syntax highlights (enforced by `mellow check --strict`):

- `let` (mutable) and `const` (compile-time immutable)
- `fn name(a: int) -> int:` and `fn(x): x * 2` lambdas (`export fn` for C ABI)
- `:` + 4-space indentation everywhere and `#` comments
- `struct`, `enum`, `match` / `case`, `if` / `elif` / `else`, `while`, `for i in 0..n:` / `0..=n:`
- `try` / `catch` / `finally` / `raise`, `none`, `true`, `false`, `!=`
- Bitwise ops (`&`, `|`, `^`, `~`, `<<`, `>>`), ternary (`a if cond else b`), `in` / `not in`, chaining (`a.add(b).len_sq()`)
- Legacy aliases (`local`, `var`, `keep`, `def`, `function`, `skill`, `then`/`do`/`end`, `--`, `//`, `~=`, `nil`, `null`, `elseif`, `show`, `put ... into`, `throw`) remain runnable via `mellow run` for backward compatibility
- Built-in self-updater (`mellow update`), native package manager, money/ledger/data built-ins, and zero Python dependency
