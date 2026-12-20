---
sidebar_position: 1
title: Syntax Guide
---

# Syntax Guide (Canonical v3.5.0 — Clean `end` Edition)

MellowLang **3.5.0** locks one clean, copy-paste-safe style: `let` / `const`, `fn`, bare headers closed with `end` (no `:`, no `then`, no `do`), and `#` comments.

```mellow
# Copy-paste safe — works even if indentation is lost
struct Player
    name: str
    hp: int

    fn damage(self, amount: int) -> int
        self.hp -= amount
        return self.hp
    end
end

enum State
    Idle
    Attack
    Dead
end

fn status(s: int) -> str
    match s
        case State.Idle
            return "waiting"
        case State.Attack
            return "fighting"
        case _
            return "unknown"
    end
end

let p = Player("Mali", 100)
p.damage(25)
let label = "ok" if p.hp > 0 else "dead"
print(p.name, p.hp, label, status(State.Attack))
```

Type annotations are optional (`let x = 10` works). Add `: int`, `: float`, `: str`, `: bool`, or struct names whenever you want compile-time checking.

> Legacy syntax (`:` blocks, `then`/`do`, `local`, `var`, `keep`, `def`, `function`, `skill`, `lambda`, `--`, `//`, `~=`, `nil`, `null`, `elseif`, `show`, `put ... into`, `throw`) still runs via `mellow run`, and is flagged with replacement hints by `mellow check --strict`.
