import React from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Roadmap(): React.JSX.Element {
  return (
    <Layout title="Roadmap" description="MellowLang development roadmap">
      <main className={styles.pageMain}>
        <div className={styles.pageHeader}>
          <Heading as="h1" className={styles.pageTitle}>
            🗺️ Roadmap
          </Heading>
          <p className={styles.pageLead}>
            MellowLang 3.11.0 ships default-deny dynamic FFI (<code>--allow-ffi</code>), exact 128-bit decimal money arithmetic, 16 KiB incremental JSONL/CSV streaming, SQLite mutating <code>PRAGMA</code> protection, overflow-checked ledger math, and HTTP server hardening on top of v3.10.0 functional pipelines &amp; LSP navigation.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(74,222,128,0.35)',
                background: 'rgba(74,222,128,0.14)', color: '#86efac', fontWeight: 800
              }}>✅ Current</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.11.0 — Security, Exact 128-Bit Money &amp; Streaming Hardening</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Default-deny FFI (<code>--allow-ffi</code>), portable 128-bit exact decimal money with scale-preserving <code>money_quantize</code>, 16 KiB incremental JSONL/CSV streaming, SQLite mutating <code>PRAGMA</code> blocking, overflow-checked ledger postings, and HTTP server/network boundary hardening.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.10.0 — Functional Pipelines, LSP Hover/Definition &amp; Column <code>.mai</code> Maps</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Added <code>.map()</code>, <code>.filter()</code>, <code>.fold()</code>/<code>.reduce()</code>, and <code>.sum()</code> list pipelines; <code>mellow lsp</code> <code>hover</code> and <code>go-to-definition</code> across <code>.mellow</code> and <code>.mai</code>; VS Code <code>@mai1</code> syntax highlighting; and column-accurate + package-import-aware <code>.mai</code> source maps.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.9.1 — AI Compact Mode (<code>.mai</code>) Upgrade</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Dynamic <code>FmtBuf</code> buffers, exact <code>decoded_line → ai_line</code> source maps across <code>check --json</code>/<code>lsp</code>/runtime, safe <code>K</code>/<code>Z</code> continuations, BPE token compaction (<code>-15.3%</code> tokens on Qwen2.5-Coder), and 4 new shorthands (<code>I ... as ...</code>, <code>F/EF ...=&gt;...</code>, <code>(x)=&gt;body</code>, inline <code>#</code> comments).
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.9.0 — Native Tooling Suite (<code>lsp</code>, <code>test</code>, <code>check --json</code>)</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Added built-in JSON-RPC 2.0 stdio language server (<code>mellow lsp</code>) for diagnostics, formatting, and completions; zero-Python test runner (<code>mellow test [--json]</code>) for <code>.mellow</code> and <code>.mai</code>; and structured <code>mellow check --json</code>.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.8.0 — Dual Syntax (<code>function</code> + <code>@mai1</code>)</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Promoted <code>function</code> as the full canonical declaration (with <code>fn</code> shorthand), and added lossless AI Compact Mode (<code>.mai</code> / <code>@mai1</code>) via <code>mellow fmt --to-ai</code> and <code>--to-human</code>.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.7.0 — Globals, Lexical Closures &amp; Systems Control</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Added top-level <code>const</code> folding and global <code>let</code> read/write inside <code>fn</code>, lexical closure capture by value (<code>make_adder(5)(10)</code>), chained invocation <code>f(a)(b)</code>, multi-line bracket-aware <code>mellow fmt</code>, and <code>int()</code>/<code>float()</code> aliases.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.6.0 — DX Tooling &amp; Cross-Platform CI</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Added built-in <code>mellow fmt</code> auto-formatter, Rust-style caret syntax diagnostics, ergonomic <code>list</code>/<code>str</code> method syntax (<code>xs.push(x)</code>, <code>s.trim().upper()</code>), updated VS Code grammar, and green macOS/Linux/Windows CI.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.5.0 — Clean <code>end</code> Canonical Standard</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Permanent copy-paste-safe style enforced via <code>mellow check --strict</code> (<code>let</code>/<code>const</code>, <code>fn</code>, bare headers closed with <code>end</code>, no <code>:</code>/<code>then</code>/<code>do</code>, <code>#</code> comments, <code>none</code>, <code>!=</code>, <code>0..=n</code>, <code>raise</code>), while keeping legacy syntax runnable via <code>mellow run</code>.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(250,204,21,0.35)',
                background: 'rgba(250,204,21,0.14)', color: '#fde047', fontWeight: 800
              }}>✅ Shipped</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.1.0 – v3.4.0 — Cranelift, Structs, Self-Update &amp; Strict Lint</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Removed the Python engine entirely, added the Rust Cranelift JIT/AOT backend producing 16.7 KB standalone binaries, and shipped <code>struct</code>, <code>enum</code>, <code>match</code>/<code>case</code>, list comprehensions, parallel assignment/swap, inline lambdas, and <code>raise</code>/<code>try</code>/<code>catch</code>/<code>finally</code>.
            </p>
          </div>

          <div className={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '999px',
                border: '1px solid rgba(148,163,184,0.20)',
                background: 'rgba(148,163,184,0.10)', color: '#cbd5e1', fontWeight: 800
              }}>🔭 Next</span>
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.12+ — Static Call Typechecking, Unboxed Structs &amp; Typed Arrays</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Token-stream recursive-descent AST frontend, closures capturing outer locals, unboxed mixed-type structs in Cranelift, call-argument type checking, and deterministic resource drops.
            </p>
          </div>
        </div>
      </main>
    </Layout>
  );
}
