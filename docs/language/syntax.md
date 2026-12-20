---
sidebar_position: 1
title: Syntax
---

# Syntax (Canonical v3.4.0)

Every construct in MellowLang **3.4.0** follows one single-level grammar (enforced by `mellow check --strict`).

| Category | Canonical v3.4.0 | Legacy Alias (`mellow run` only) |
| --- | --- | --- |
| Variables / Constants | `let x = 10`, `const PI: float = 3.14` | `local`, `var`, `keep` |
| Functions / Lambdas | `fn f(a: int) -> int:`, `fn(x): x * 2`, `export fn` | `def`, `export def`, `function`, `skill`, `lambda` |
| Blocks | `:` + 4-space indentation everywhere | `then`, `do`, `end`, `repeat`, `until` |
| Comments | `# comment` | `--`, `//` |
| Conditionals / Match | `if:` / `elif:` / `else:` / `match:` / `case:` | `check`, `also`, `elseif` |
| Loops / Ranges | `for i in 0..n:`, `0..=n:`, `for x in xs:`, `while c:` | `for i = a, b`, `loop` |
| Values / Compare | `none`, `true`, `false`, `==`, `!=` | `nil`, `null`, `~=` |
| Errors | `try:` / `catch e:` / `finally:` / `raise` | `throw` |
| I/O & Lists | `print(...)`, `list.push(xs, val)` | `show`, `put ... into` |
| Operators | `and`, `or`, `not`, `in`, `not in`, `&`, `\|`, `^`, `~`, `<<`, `>>`, `a if c else b` | — |

## Example

```mellow
struct Vec2:
    x: float
    y: float

    fn add(self, other: Vec2) -> Vec2:
        return Vec2(self.x + other.x, self.y + other.y)

    fn len_sq(self) -> float:
        return self.x * self.x + self.y * self.y

const SCALE: float = 2.0
let p: Vec2 = Vec2(3.0, 4.0)
let q: Vec2 = Vec2(1.0, 2.0)
print(p.add(q).len_sq() * SCALE)  # 104
```

## Validate Strictly

```bash
mellow check --strict examples/quickstart.mellow
```
