import React from 'react';
import { Download, CheckCircle2, Terminal, AlertCircle, PackageCheck, Cpu } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export const InstallationPage: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="space-y-3 pb-6 border-b border-ink-200 dark:border-ink-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-copper-50 dark:bg-copper-950/80 text-copper-700 dark:text-copper-300 text-xs font-mono font-bold">
          <Download className="w-3.5 h-3.5 text-copper-500" />
          <span>INSTALLATION & DEPENDENCIES</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white tracking-tight">
          Installing SchemaSplint
        </h1>
        <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">
          Get started with SchemaSplint using standard Python package managers.
        </p>
      </div>

      {/* Primary Pip Command Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-ink-900 dark:text-white flex items-center gap-2">
          <Terminal className="w-5 h-5 text-copper-500" />
          <span>Standard Pip Installation</span>
        </h2>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          SchemaSplint is distributed on PyPI as a pure Python wheel. Install it directly into your virtual environment:
        </p>

        <CodeBlock
          language="bash"
          title="Terminal"
          code="pip install schemasplint"
        />

        <p className="text-xs text-ink-500 dark:text-ink-400">
          Or add it to your <code className="font-mono text-ink-700 dark:text-ink-300">pyproject.toml</code> or <code className="font-mono text-ink-700 dark:text-ink-300">requirements.txt</code> file.
        </p>
      </section>

      {/* System Requirements */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <h2 className="text-xl font-bold text-ink-900 dark:text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-teal-500" />
          <span>Requirements</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 text-signal-green-500" />
              <span>Python 3.10+</span>
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400">
              Compatible with Python 3.10, 3.11, 3.12, and 3.13+. Takes advantage of modern type union syntax and performance optimizations.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 text-signal-green-500" />
              <span>Pydantic v2+</span>
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400">
              Requires Pydantic v2 (<code className="font-mono text-[11px]">pydantic &gt;= 2.0.0</code>) for Rust-accelerated schema compilation and validation speed.
            </p>
          </div>
        </div>
      </section>

      {/* Zero Other Dependencies Note */}
      <section className="p-5 rounded-2xl bg-signal-green-50 dark:bg-signal-green-950/30 border border-signal-green-200 dark:border-signal-green-800/80 text-signal-green-900 dark:text-signal-green-200 space-y-2">
        <div className="flex items-center gap-2 font-bold text-sm text-signal-green-800 dark:text-signal-green-300">
          <PackageCheck className="w-4 h-4 text-signal-green-600 dark:text-signal-green-400" />
          <span>Zero Extra Dependencies</span>
        </div>
        <p className="text-xs leading-relaxed text-signal-green-800/90 dark:text-signal-green-300/90">
          SchemaSplint has <strong>no other external third-party dependencies</strong> beyond Pydantic v2 and standard Python libraries (<code className="font-mono text-[11px]">re</code>, <code className="font-mono text-[11px]">json</code>, <code className="font-mono text-[11px]">sqlite3</code>, <code className="font-mono text-[11px]">typing</code>). It installs clean without inflating your container image size or causing dependency tree conflicts.
        </p>
      </section>

      {/* Verification Code */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <h2 className="text-xl font-bold text-ink-900 dark:text-white">
          Verify Installation
        </h2>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          Verify that SchemaSplint was installed correctly by printing its version:
        </p>

        <CodeBlock
          language="bash"
          title="Terminal"
          code='python -c "import schemasplint; print(schemasplint.__version__)"'
        />
      </section>
    </div>
  );
};
