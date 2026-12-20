---
sidebar_position: 1
title: Syntax
---

# Syntax (MellowLang 3.3.0)

MellowLang **3.3.0** unifies clean **Lua + Python** syntax with optional static type checking and native Cranelift compilation.

```mellow
struct Vec2
    x: float
    y: float

    fn add(self, other: Vec2) -> Vec2
        return Vec2(self.x + other.x, self.y + other.y)
    end

    fn len_sq(self) -> float
        return self.x * self.x + self.y * self.y
    end
end

const SCALE: float = 2.0
let p: Vec2 = Vec2(3.0, 4.0)
let q: Vec2 = Vec2(1.0, 2.0)
print(p.add(q).len_sq() * SCALE)
```

## Canonical Forms vs Compatibility Aliases

| Feature | Canonical v3.3.0 | Aliases / Also Supported |
| --- | --- | --- |
| Mutable variable | `let x = 10` | `local`, `var`, `keep` |
| Constant | `const PI: float = 3.14` | Compile-time immutability |
| Function | `fn f(a: int) -> int` | `def`, `function`, `skill`, `export fn` |
| Blocks | `then` / `do` / `end` **or** `:` + 4-space indent | Single-line `if c then a = 1 end` |
| Comments | `--` or `#` | `//` |
| Null / Not-equal | `none`, `!=` | `nil`, `null`, `~=` |
| Ranges / Loops | `0..n`, `0..=n` | `range(...)`, `for i = 1, 10, 2 do ... end`, `repeat ... until` |
| Operators | `&`, `\|`, `^`, `~`, `<<`, `>>`, `in`, `not in` | Ternary `a if cond else b`, `arr[i] += v` |

## Values & Data Structures

- `none` (`nil` / `null`), `true`, `false`
- 64-bit signed integers (`int` / `i64`), 64-bit floats (`float` / `f64`), UTF-8 strings (`str`)
- Lists, list comprehensions, maps, string slicing, parallel assign/swap
- `struct` with methods (`self`) and chained access (`a.add(b).len_sq()`, `r.origin.x`)
- `enum` and `match` / `case` (`|` patterns, `_` wildcard)
- First-class functions, inline lambdas (`lambda x: ...`, `fn(a, b): ...`), and `try` / `catch` / `finally` + `raise`

## Self-Update

```bash
mellow update --check
mellow update
mellow update --rollback
```
