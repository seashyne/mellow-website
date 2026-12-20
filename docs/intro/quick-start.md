---
sidebar_position: 3
title: Quick Start
---

# Quick Start

Create `hello.mellow`:

```mellow
-- Canonical Mellow 3.3.0: let/const + fn + Lua/Python blocks
const SCALE: float = 2.0

fn sum_even_squares(limit: int) -> int
    let total: int = 0
    for i in 0..=limit do
        if (i & 1) == 0 then
            total += i * i
        end
    end
    return total
end

print(sum_even_squares(10), SCALE)
```

Run on the bytecode VM, run with Cranelift JIT, or compile to a standalone native binary:

```bash
mellow run hello.mellow
mellow run --jit-strict hello.mellow
mellow build --aot-strict hello.mellow -o hello
./hello
```
