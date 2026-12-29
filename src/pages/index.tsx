import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

type FeatureItem = {
  title: string;
  description: string;
  label: string;
};

type UseCaseItem = {
  title: string;
  examples: string[];
  icon: string;
};

type PathItem = {
  title: string;
  description: string;
  to: string;
  action: string;
};

type ReleaseItem = {
  label: string;
  title: string;
  text: string;
};

type ProofItem = {
  value: string;
  label: string;
};

const FEATURE_LIST: FeatureItem[] = [
  {
    title: 'Clean end canonical syntax',
    description:
      'let/const, fn, bare headers closed with end (no ":", no "then", no "do"), and "#" comments — copy-paste safe and enforced by mellow check --strict.',
    label: 'Syntax',
  },
  {
    title: 'Zero-Python native speed',
    description:
      'Run on the standalone C VM or compile to native machine code with Cranelift JIT & AOT (~16.7 KB Linux binaries, 1.06×–1.27× Rust -O).',
    label: 'Cranelift',
  },
  {
    title: 'Compile-time safety',
    description:
      'Catch const reassignment and annotated type mismatches at compile time, with sandbox profiles for finance and data jobs.',
    label: 'Safety',
  },
  {
    title: 'Self-updating CLI',
    description:
      'Ship and update cleanly with mellow update (--check, --rollback, SHA-256 verification), doctor, check, pkg, and build.',
    label: 'Ship',
  },
];

const USE_CASE_LIST: UseCaseItem[] = [
  {
    title: 'Core & CLI tools',
    examples: ['16.7 KB native binaries', 'Zero Python dependency', 'Self-updating CLI', 'Fast startup'],
    icon: '01',
  },
  {
    title: 'Finance & data',
    examples: ['Precise money rules', 'JSONL/CSV batches', 'SQLite queries', 'Immutable ledgers'],
    icon: '02',
  },
  {
    title: 'Games & scripting',
    examples: ['Structs & methods', 'Enums & match', 'Ranges 0..n / 0..=n', 'Bitwise & chaining'],
    icon: '03',
  },
  {
    title: 'Native toolchain',
    examples: ['Cranelift JIT (--jit)', 'Zero-cc AOT (build)', 'C ABI export', 'Dynamic FFI'],
    icon: '04',
  },
];

const LATEST_VERSION = 'v3.10.0';
const CURRENT_PROFILE = 'Mellow 3.10.0 · Pipelines + LSP Navigation';
const SOURCE_REPO = 'https://github.com/seashyne/mellow-programming-language';
const LATEST_BRANCH = 'https://github.com/seashyne/mellow-programming-language/releases/tag/v3.10.0';
const PACKAGE_REGISTRY = 'https://mellow-public-registry.jirayut-wh.workers.dev/packages';
const PROOF_ITEMS: ProofItem[] = [
  { value: '1.06×', label: 'mod_chain vs Rust -O' },
  { value: '16.7 KB', label: 'Native AOT binary' },
  { value: '0 Py', label: 'Zero Python required' },
  { value: '320 pass', label: 'Native parity tests' },
];
const RELEASE_ITEMS: ReleaseItem[] = [
  {
    label: 'Syntax',
    title: 'Copy-paste-safe clean end',
    text: 'let/const, fn, bare headers closed with end (no ":", no "then", no "do"), "#" comments, none, !=, 0..=n, and raise.',
  },
  {
    label: 'Speed',
    title: 'Cranelift JIT & AOT optimizations',
    text: 'Magic-multiplier constant modulo (1.06× Rust -O) and accumulator tail-call elimination with leaf inlining (1.27× Rust -O).',
  },
  {
    label: 'Safety',
    title: 'Real const & type annotations',
    text: 'Compile-time const immutability, static type mismatch checks, bitwise ops, ternary, in/not in, and chained methods.',
  },
  {
    label: 'Tooling',
    title: 'Native lsp, test & check --json',
    text: 'Built-in JSON-RPC 2.0 stdio language server (mellow lsp), zero-Python test runner (mellow test [--json]), and structured JSON diagnostics.',
  },
];

const QUICK_STEPS = [
  {
    title: 'Clone the source',
    text: 'Grab MellowLang 3.10.0 directly from the main repository.',
    code: 'git clone https://github.com/seashyne/mellow-programming-language.git',
  },
  {
    title: 'Build native + Cranelift',
    text: 'Compile the standalone C CLI with Cranelift JIT & AOT on Linux (zero Python).',
    code: 'bash scripts/build-cranelift-linux.sh',
  },
  {
    title: 'Check & build native',
    text: 'Enforce canonical syntax strictly and compile to a ~16.7 KB binary.',
    code: 'mellow check --strict examples/quickstart.mellow && mellow build --aot-strict examples/quickstart.mellow -o app',
  },
];

const PATH_ITEMS: PathItem[] = [
  {
    title: 'I am new to Mellow',
    description: 'Learn the canonical v3.3.0 Lua+Python syntax, native C runtime, and Cranelift speed story.',
    to: '/docs/intro/what-is-mellow',
    action: 'Read the overview',
  },
  {
    title: 'I want to install & run',
    description: 'Build on Linux/macOS/Windows, run Cranelift JIT/AOT, and use mellow update.',
    to: '/docs/intro/installation',
    action: 'Install the CLI',
  },
  {
    title: 'I need the syntax',
    description: 'Explore let/const, fn, end or : blocks, structs, match, ranges 0..=n, bitwise, and chaining.',
    to: '/docs/language/syntax',
    action: 'Open syntax docs',
  },
];

function Feature({ title, description, label }: FeatureItem) {
  return (
    <div className={clsx('col col--3', styles.featureCard)}>
      <div className={styles.featureLabel}>{label}</div>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDescription}>{description}</p>
    </div>
  );
}

function UseCase({ title, examples, icon }: UseCaseItem) {
  return (
    <div className={clsx('col col--3', styles.useCaseCard)}>
      <div className={styles.useCaseIcon}>
        <span style={{ fontSize: '2.5rem' }}>{icon}</span>
      </div>
      <h3 className={styles.useCaseTitle}>{title}</h3>
      <ul className={styles.useCaseList}>
        {examples.map((example, idx) => (
          <li key={idx}>{example}</li>
        ))}
      </ul>
    </div>
  );
}

function PathCard({ title, description, to, action }: PathItem) {
  return (
    <Link className={styles.pathCard} to={to}>
      <h3>{title}</h3>
      <p>{description}</p>
      <span>{action}</span>
    </Link>
  );
}

function ReleaseItem({ label, title, text }: ReleaseItem) {
  return (
    <div className={styles.releaseItem}>
      <span>{label}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default function Home(): React.JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  const logoSrc = useBaseUrl('/img/Logo.png');

  const DOC_WHAT_IS = '/docs/intro/what-is-mellow';
  const DOC_INSTALL = '/docs/intro/installation';
  const DOC_SYNTAX = '/docs/language/syntax';

  return (
    <Layout
      title={`${siteConfig.title} - Clean end Native Language`}
      description="MellowLang 3.10.0: Functional list pipelines (.map/.filter/.fold/.sum), LSP hover & go-to-definition, VS Code @mai1 highlighting, and column-accurate .mai source maps on Cranelift."
    >
      <header className={clsx('hero hero--dark', styles.heroBanner)}>
        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.heroBadge}>
              <span className={styles.badgePulse}>●</span> {CURRENT_PROFILE}
            </div>

            <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
              Human-clean <code>end</code> syntax. Near Rust + C speed.
            </Heading>

            <p className={clsx('hero__subtitle', styles.heroSubtitle)}>
              MellowLang 3.10.0 ships functional list pipelines (<code>.map</code>, <code>.filter</code>, <code>.fold</code>, <code>.sum</code>), LSP <code>hover</code> &amp; <code>go-to-definition</code> across <code>.mellow</code> and <code>.mai</code>, and column-accurate <code>.mai</code> source maps.
            </p>

            <p className={styles.heroDescription}>
              Zero Python required. Compile directly to ~16.7 KB Linux executables running 1.06×–1.27× of <code>rustc -O</code> on compute benchmarks, with compile-time <code>const</code> &amp; type checks and built-in <code>mellow update</code>.
            </p>

            <div className={styles.heroButtons}>
              <Link className={clsx('button button--primary button--lg', styles.heroButton)} to={DOC_WHAT_IS}>
                Read the docs
              </Link>

              <Link className={clsx('button button--secondary button--lg', styles.heroButton)} to={DOC_SYNTAX}>
                View syntax
              </Link>

              <Link
                className={clsx('button button--outline button--lg', styles.heroButton)}
                to={LATEST_BRANCH}
                target="_blank"
                rel="noreferrer"
              >
                Release {LATEST_VERSION}
              </Link>

              <Link
                className={clsx('button button--outline button--lg', styles.heroButton)}
                to={PACKAGE_REGISTRY}
                target="_blank"
                rel="noreferrer"
              >
                Registry
              </Link>
            </div>

            <div className={styles.proofGrid}>
              {PROOF_ITEMS.map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.productPanel}>
              <div className={styles.panelHeader}>
                <img src={logoSrc} alt="Mellow Logo" />
                <div>
                  <strong>MellowLang</strong>
                  <span>Language source checkout</span>
                </div>
              </div>
              <pre className={styles.heroTerminal}>
                <code>{`git clone https://github.com/seashyne/mellow-programming-language.git
cd mellow-programming-language
bash scripts/build-cranelift-linux.sh
mellow check --strict examples/quickstart.mellow`}</code>
              </pre>
              <div className={styles.panelGrid}>
                <div>
                  <span>Backend</span>
                  <strong>C + Cranelift</strong>
                </div>
                <div>
                  <span>Release</span>
                  <strong>{LATEST_VERSION}</strong>
                </div>
                <div>
                  <span>Binary size</span>
                  <strong>16.7 KB</strong>
                </div>
                <div>
                  <span>Python needed</span>
                  <strong>None</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.quickStart}>
          <div className="container">
            <div className={styles.quickIntro}>
              <Heading as="h2" className={styles.sectionTitle}>
                Start from the real repository
              </Heading>
              <p className={styles.sectionSubtitle}>
                The website points to the language source directly, so installation, examples, and release notes stay tied to the project that ships the CLI.
              </p>
            </div>
            <div className={styles.stepGrid}>
              {QUICK_STEPS.map((step, idx) => (
                <div className={styles.stepCard} key={step.title}>
                  <span className={styles.stepNumber}>{idx + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <code>{step.code}</code>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.releaseBand}>
          <div className="container">
            <div className={styles.releaseHeader}>
              <span>Mellow 3.10.0</span>
              <Heading as="h2">Permanent Clean <code>end</code> Canonical Syntax</Heading>
              <p>
                <code>mellow check --strict</code> enforces <code>let</code> / <code>const</code>, <code>fn</code>, clean <code>end</code> blocks (no <code>:</code>, <code>then</code>, or <code>do</code>), and <code>#</code> comments everywhere while legacy syntax stays runnable via <code>mellow run</code>.
              </p>
            </div>
            <div className={styles.releaseGrid}>
              {RELEASE_ITEMS.map((item) => (
                <ReleaseItem key={item.title} {...item} />
              ))}
            </div>
            <div className={styles.releaseActions}>
              <Link className="button button--secondary button--lg" to="/release-pipeline">
                View release pipeline
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.features}>
          <div className="container">
            <div className="text--center">
              <Heading as="h2" className={styles.sectionTitle}>
                What Mellow is for
              </Heading>
              <p className={styles.sectionSubtitle}>
                A compact scripting layer for automation that should be easy to audit before it runs.
              </p>
            </div>
            <div className="row">
              {FEATURE_LIST.map((props, idx) => (
                <Feature key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.codeShowcase}>
          <div className="container">
            <div className="row">
              <div className="col col--6">
                <Heading as="h2" className={styles.sectionTitle}>
                  Syntax kept close to the task
                </Heading>
                <p className={styles.sectionSubtitle}>
                  Mellow code is intentionally direct: declarations, functions, loops, records, and controlled helpers.
                </p>

                <div className={styles.codeExamples}>
                  <div className={styles.codeExample}>
                    <h4 style={{ color: '#fbbf24' }}>Canonical v3.5.0 (Clean end)</h4>
                    <pre>
                      <code>{`# Clean end blocks — no ':', 'then', or 'do'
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

const SCALE = 2.0
let a = Vec2(3.0, 4.0)
let b = Vec2(1.0, 2.0)
print(a.add(b).len_sq() * SCALE)  # 104`}</code>
                    </pre>
                  </div>

                  <div className={styles.codeExample}>
                    <h4 style={{ color: '#4ade80' }}>Money-safe rules</h4>
                    <pre>
                      <code>{`let subtotal = money("0.10", "THB")
let fee = money("0.20", "THB")
let total = money_add(subtotal, fee)

print(money_format(total))`}</code>
                    </pre>
                  </div>

                  <div className={styles.codeExample}>
                    <h4 style={{ color: '#f472b6' }}>Batched data</h4>
                    <pre>
                      <code>{`let stream = data_open_jsonl("records.jsonl", 1000)
let batch = data_next(stream)
while len(batch) > 0:
    let sales = data_where(batch, "kind", "==", "sale")
    print(data_sum(sales, "amount"))
    batch = data_next(stream)`}</code>
                    </pre>
                  </div>
                </div>
              </div>

              <div className="col col--6">
                <div className={styles.visionCard}>
                  <h3>Cranelift Native Benchmarks (vs rustc -O)</h3>
                  <p>Measured on Linux x86_64 with identical outputs verified across VM, JIT, and AOT (5-run median):</p>
                  <ul className={styles.visionList}>
                    <li><code>mod_chain</code> (100M): <strong>365.8 ms</strong> vs 345.1 ms Rust (<strong>1.06×</strong>)</li>
                    <li><code>fib40</code>: <strong>298.5 ms</strong> vs 234.8 ms Rust (<strong>1.27×</strong>)</li>
                    <li><code>mandelbrot</code>: <strong>31.0 ms</strong> vs 26.3 ms Rust (<strong>1.18×</strong>)</li>
                    <li><code>sieve</code> (1M): <strong>11.0 ms</strong> vs 9.2 ms Rust (<strong>1.19×</strong>)</li>
                  </ul>
                </div>

                <div className={styles.cliCard}>
                  <h3>CLI usage</h3>
                  <pre>
                    <code>{`mellow --version
mellow check --strict --json examples/quickstart.mellow
mellow test --json tests/
mellow lsp
mellow run --jit-strict examples/quickstart.mellow
mellow build --aot-strict examples/quickstart.mellow -o app
mellow update --check
mellow doctor`}</code>
                  </pre>
                </div>

                <div className={styles.statsCard}>
                  <div className={styles.statItem}>
                    <span className={styles.statNumber} style={{ color: '#fbbf24' }}>
                      v3.10.0
                    </span>
                    <span className={styles.statLabel}>Current Release</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statNumber} style={{ color: '#4ade80' }}>
                      1.06×
                    </span>
                    <span className={styles.statLabel}>vs Rust -O</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statNumber} style={{ color: '#38bdf8' }}>
                      16.7 KB
                    </span>
                    <span className={styles.statLabel}>AOT Binary</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.useCases}>
          <div className="container">
            <div className="text--center">
              <Heading as="h2" className={styles.sectionTitle}>
                Use cases
              </Heading>
              <p className={styles.sectionSubtitle}>
                Think of Mellow as scripting for places where safety, repeatability, and reviewability matter.
              </p>
            </div>
            <div className="row">
              {USE_CASE_LIST.map((props, idx) => (
                <UseCase key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.pathSection}>
          <div className="container">
            <div className="text--center">
              <Heading as="h2" className={styles.sectionTitle}>
                Choose your path
              </Heading>
              <p className={styles.sectionSubtitle}>
                The site is organized around what you are trying to do next.
              </p>
            </div>
            <div className={styles.pathGrid}>
              {PATH_ITEMS.map((item) => (
                <PathCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className={clsx(styles.ctaSection, 'hero hero--primary')}>
          <div className="container text--center">
            <Heading as="h2" className={styles.ctaTitle}>
              Ready to try Mellow?
            </Heading>
            <p className={styles.ctaDescription}>
              Start with installation or open the playground to scan the syntax quickly.
            </p>
            <div className={styles.ctaButtons}>
              <Link className={clsx('button button--secondary button--lg', styles.ctaButton)} to={DOC_INSTALL}>
                Install
              </Link>
              <Link className={clsx('button button--outline button--lg', styles.ctaButton)} to="/playground">
                Playground
              </Link>
              <Link
                className={clsx('button button--outline button--lg', styles.ctaButton)}
                to={SOURCE_REPO}
                target="_blank"
                rel="noreferrer"
              >
                Source repo
              </Link>
              <Link
                className={clsx('button button--outline button--lg', styles.ctaButton)}
                to={PACKAGE_REGISTRY}
                target="_blank"
                rel="noreferrer"
              >
                Registry
              </Link>
              <Link className={clsx('button button--outline button--lg', styles.ctaButton)} to="/donate">
                Support
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
