---
sidebar_position: 2
title: Variables
---

# Variables

Use **`let`** for mutable variables and **`const`** for compile-time immutable bindings:

```mellow
let hp: int = 100
let name: str = "Hero"
const MAX_HP: int = 100

hp -= 25
# MAX_HP = 200  (compile error: cannot reassign const variable)
```

Type annotations are optional (`let x = 10` works), and annotated declarations are checked at compile time:

```mellow
# let bad: int = "hello"  (compile error: type mismatch)
```

`mellow check --strict` rejects legacy aliases (`local`, `var`, `keep`) and guides callers to `let` / `const`.
