---
sidebar_position: 1
title: What is Mellow?
---

# What is Mellow

Mellow (MellowLang) is a **zero-Python, native-first programming language** built around a **permanent, copy-paste-safe Canonical Syntax (Clean `end` Edition)** — `let`, `const`, `fn`, bare block headers closed with `end` (no `:`, no `then`, no `do`, no `{}` or `;`), and `#` comments — compiled by a **Cranelift JIT/AOT machine-code backend** into **~16.7 KB** standalone executables near Rust `-O` speed.

**MellowLang 3.10.0** is the current standard release.

Canonical syntax highlights (enforced by `mellow check --strict`):

- `let` (mutable) and `const` (compile-time immutable) — type annotations optional (`let x = 10` works)
- `fn name(a) -> ret ... end` and `fn(x): x * 2` lambdas (`export fn` for C ABI)
- Clean `end` blocks everywhere (copy-paste safe even without indentation!) and `#` comments
- `struct ... end`, `enum ... end`, `match` / `case` ... `end`, `if` / `elif` / `else` ... `end`, `while`, `for i in 0..n` / `0..=n` ... `end`
- `try` / `catch` / `finally` / `raise` ... `end`, `none`, `true`, `false`, `!=`
- Bitwise ops (`&`, `|`, `^`, `~`, `<<`, `>>`), ternary (`a if cond else b`), `in` / `not in`, chaining (`a.add(b).len_sq()`)
- Built-in native tooling: `mellow lsp`, `mellow test [--json]`, `mellow check --json`, and `mellow fmt`
- Legacy syntax (`:` blocks, `then`/`do`, `local`, `var`, `keep`, `def`, `skill`, `--`, `//`, `~=`, `nil`, `null`, `elseif`, `show`, `put ... into`, `throw`) remains runnable via `mellow run` for backward compatibility
- Built-in self-updater (`mellow update`), native package manager, money/ledger/data built-ins, and zero Python dependency
