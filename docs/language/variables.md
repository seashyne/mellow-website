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
-- MAX_HP = 200  (compile error: cannot reassign const variable)
```

Type annotations are optional (`let x = 10` works), and annotated declarations are checked at compile time:

```mellow
-- let bad: int = "hello"  (compile error: type mismatch)
```

`local`, `var`, and `keep` are exact compatibility aliases for `let`, but `let` / `const` is the canonical MellowLang 3.3.0 standard.
