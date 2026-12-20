---
sidebar_position: 1
title: What is Mellow?
---

# What is Mellow

Mellow (MellowLang) is a **zero-Python, native-first programming language** that blends **Lua + Python ergonomics** (`let` / `const`, `fn`, optional type hints, Python indentation or Lua `then`/`do`/`end` blocks) with a **Cranelift JIT/AOT machine-code backend** targeting **~16.7 KB** standalone executables near Rust `-O` speed.

**MellowLang 3.3.0** is the current standard release.

Core highlights:

- **`let`** (mutable) and **`const`** (compile-time immutable) as the primary variable standard (`local`, `var`, `keep` kept as exact compatibility aliases)
- **`fn`** functions with optional static type checking (`def`, `function`, `skill` remain aliases)
- Both Python 4-space indentation (`:`) and explicit Lua-style blocks (`then`, `do`, `elseif`, `else`, `end`, `repeat ... until`)
- `struct`, `enum`, `match`/`case`, `try`/`catch`/`finally`, `raise`/`throw`, first-class functions & inline lambdas
- Ranges `0..n`, `0..=n`, `range(...)`, and Lua numeric `for i = start, stop[, step] do ... end`
- Bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`), ternary (`a if cond else b`), `in`/`not in`, list comprehensions, string slicing, parallel assign/swap, and method/field chaining
- Built-in self-updater (`mellow update`), native package manager, money/ledger/data built-ins, and zero Python dependency
