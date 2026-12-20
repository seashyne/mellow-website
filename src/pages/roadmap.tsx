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
            MellowLang 3.4.0 locks one single-level Canonical Syntax (<code>let</code>/<code>const</code>, <code>fn</code>, <code>:</code> indentation, <code>#</code> comments) on top of the zero-Python Native C VM and Cranelift JIT/AOT compiler.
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
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.4.0 — Single-Level Canonical Standard</h3>
            </div>
            <p style={{ marginTop: '0.75rem', color: '#94a3b8', lineHeight: 1.7 }}>
              Enforces one cohesive language level via <code>mellow check --strict</code> (<code>let</code>/<code>const</code>, <code>fn</code>, <code>:</code> indentation, <code>#</code> comments, <code>none</code>, <code>!=</code>, <code>0..n</code>/<code>0..=n</code>, <code>raise</code>, <code>print()</code>, <code>list.push()</code>), while keeping legacy aliases runnable via <code>mellow run</code>.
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
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.1.0 – v3.3.0 — Cranelift, Structs, Self-Update &amp; Fast Math</h3>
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
              <h3 style={{ margin: 0, fontWeight: 900 }}>v3.5+ — Full AST, Closures &amp; Unboxed Structs</h3>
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
