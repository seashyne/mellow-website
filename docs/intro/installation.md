---
sidebar_position: 2
title: Installation
---

# Installation

MellowLang **3.10.0** ships as a standalone native executable — **no Python required**.

## Linux (with Cranelift Native JIT & AOT)

```bash
git clone https://github.com/seashyne/mellow-programming-language.git
cd mellow-programming-language
bash scripts/build-cranelift-linux.sh
export PATH="$HOME/.local/bin:$PATH"
mellow doctor
mellow check --strict examples/quickstart.mellow
mellow run --jit-strict examples/quickstart.mellow
```

## Linux / macOS (Core C Runtime, single C compiler)

```bash
git clone https://github.com/seashyne/mellow-programming-language.git
cd mellow-programming-language
scripts/build-native.sh --release --out bin/mellow
./install.sh --add-path
mellow doctor
mellow run examples/quickstart.mellow
```

## Windows (PowerShell)

```powershell
git clone https://github.com/seashyne/mellow-programming-language.git
cd mellow-programming-language
.\scripts\install-native.ps1
mellow doctor
mellow run examples\quickstart.mellow
```

## Self-Update

Once installed, keep `mellow` updated directly from GitHub Releases (with SHA-256 verification and `--rollback`):

```bash
mellow update --check
mellow update
mellow update --rollback
```
