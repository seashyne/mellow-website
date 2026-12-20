---
sidebar_position: 1
title: Syntax Guide
---

# Syntax Guide (Canonical v3.4.0)

MellowLang **3.4.0** enforces one uniform, single-level style (check with `mellow check --strict`): `let` / `const`, `fn`, `:` + 4-space indentation, and `#` comments.

```mellow
# Canonical Mellow 3.4.0 — one consistent level throughout
struct Vec2:
    x: float
    y: float

    fn add(self, other: Vec2) -> Vec2:
        return Vec2(self.x + other.x, self.y + other.y)

    fn len_sq(self) -> float:
        return self.x * self.x + self.y * self.y

enum Mode:
    Fast
    Safe

fn mode_code(mode: int) -> int:
    match mode:
        case Mode.Fast:
            return 1
        case Mode.Safe:
            return 2
        case _:
            return 0

const SCALE: float = 2.0
let a: Vec2 = Vec2(3.0, 4.0)
let b: Vec2 = Vec2(1.0, 2.0)
let energy: float = a.add(b).len_sq() * SCALE
let ok: int = 1 if energy >= 100.0 else 0
print(energy, ok, mode_code(Mode.Fast))
```

> Legacy aliases (`local`, `var`, `keep`, `def`, `function`, `skill`, `lambda`, `then`/`do`/`end`, `--`, `//`, `~=`, `nil`, `null`, `elseif`, `show`, `put ... into`, `throw`) still run via `mellow run`, and are rejected with replacement hints by `mellow check --strict`.
