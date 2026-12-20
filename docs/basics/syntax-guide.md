---
sidebar_position: 1
title: Syntax Guide
---

# Syntax Guide (v3.3.0)

MellowLang **3.3.0** uses **`let` / `const` + `fn`** as the canonical standard and supports **both** Lua-style explicit blocks (`then` / `do` / `end`) and Python-style 4-space indentation (`:`).

```mellow
-- Lua + Python hybrid style (with optional static types)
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
let a: Vec2 = Vec2(3.0, 4.0)
let b: Vec2 = Vec2(1.0, 2.0)
let energy: float = a.add(b).len_sq() * SCALE
let ok: int = 1 if energy >= 100.0 else 0
print(energy, ok)
```

> **`let` vs `local`:** Both behave identically in MellowLang 3.3.0. `let` / `const` is the recommended canonical style; `local`, `var`, and `keep` remain available as compatibility aliases.

Python-style indentation works seamlessly too:

```mellow
let hp = 100

fn status(v: int) -> int:
    if v < 10:
        return 0
    elif v < 50:
        return 1
    else:
        return 2

print(status(hp))
```
