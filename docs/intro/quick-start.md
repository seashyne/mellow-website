---
sidebar_position: 3
title: Quick Start
---

# Quick Start

Create `hello.mellow` using canonical MellowLang 3.4.0 syntax:

```mellow
# Canonical Mellow 3.4.0 — passes `mellow check --strict`
const SCALE: float = 2.0

fn sum_even_squares(limit: int) -> int:
    let total: int = 0
    for i in 0..=limit:
        if (i & 1) == 0:
            total += i * i
    return total

print(sum_even_squares(10), SCALE)
```

Check strictly, run with Cranelift JIT, or compile to a standalone native binary:

```bash
mellow check --strict hello.mellow
mellow run --jit-strict hello.mellow
mellow build --aot-strict hello.mellow -o hello
./hello
```
