---
sidebar_position: 3
title: Quick Start
---

# Quick Start

Create `hello.mellow` using MellowLang **3.5.0** Clean `end` syntax (copy-paste safe, optional types):

```mellow
# Clean `end` edition — passes `mellow check --strict`
const SCALE = 2.0

fn sum_even_squares(limit)
    let total = 0
    for i in 0..=limit
        if (i & 1) == 0
            total += i * i
        end
    end
    return total
end

print(sum_even_squares(10), SCALE)
```

Check strictly, run with Cranelift JIT, or compile to a standalone native binary:

```bash
mellow check --strict hello.mellow
mellow run --jit-strict hello.mellow
mellow build --aot-strict hello.mellow -o hello
./hello
```
