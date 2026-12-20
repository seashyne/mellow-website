---
sidebar_position: 1
title: Syntax
---

# Syntax (Canonical v3.5.0 — Clean `end` Edition)

Every construct in MellowLang **3.5.0** follows one permanent, copy-paste-safe grammar (enforced by `mellow check --strict`).

| Category | Canonical v3.5.0 | Legacy Alias (`mellow run` only) |
| --- | --- | --- |
| Variables / Constants | `let x = 10`, `const PI = 3.14` (optional `: int`) | `local`, `var`, `keep` |
| Functions / Lambdas | `fn f(a) -> ret ... end`, `fn(x): x * 2`, `export fn` | `def`, `export def`, `function`, `skill`, `lambda` |
| Blocks | Bare headers closed with `end` (no `:`, `then`, `do`) | `:` + indent, `then`, `do`, `repeat`, `until` |
| Comments | `# comment` | `--`, `//` |
| Conditionals / Match | `if` / `elif` / `else` / `match` / `case` ... `end` | `check`, `also`, `elseif` |
| Loops / Ranges | `for i in 0..n` / `0..=n` / `for x in xs` / `while c` ... `end` | `for i = a, b`, `loop` |
| Values / Compare | `none`, `true`, `false`, `==`, `!=` | `nil`, `null`, `~=` |
| Errors | `try` / `catch e` / `finally` / `raise` ... `end` | `throw` |
| I/O & Lists | `print(...)`, `list.push(xs, val)` | `show`, `put ... into` |
| Operators | `and`, `or`, `not`, `in`, `not in`, `&`, `\|`, `^`, `~`, `<<`, `>>`, `a if c else b` | — |

## Example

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

const SCALE = 2.0
let p = Vec2(3.0, 4.0)
let q = Vec2(1.0, 2.0)
print(p.add(q).len_sq() * SCALE)  # 104
```

## Validate Strictly

```bash
mellow check --strict examples/quickstart.mellow
```
