import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Terminal, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles, 
  Github, 
  ExternalLink,
  Shield,
  FileCode2,
  Wrench,
  Ban
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { PageId } from '../types';

interface HomePageProps {
  onSelectPage: (id: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectPage }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-200">
      {/* Hero Section */}
      <section className="pt-2 pb-6 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-copper-50 dark:bg-copper-950/80 border border-copper-200 dark:border-copper-800/80 text-copper-700 dark:text-copper-300 text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5 text-copper-500" />
          <span>Zero-Dependency Python Library for LLM Output Reliability</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-900 dark:text-white font-sans">
            SchemaSplint
          </h1>
          <p className="text-xl sm:text-2xl text-ink-600 dark:text-ink-300 max-w-3xl leading-relaxed font-normal">
            Validate and auto-repair JSON output from LLMs before it breaks your application.
          </p>
        </div>

        {/* Quick Install Bar & Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink-900 dark:bg-ink-950 text-ink-100 font-mono text-xs border border-ink-800 shadow-sm">
            <Terminal className="w-4 h-4 text-signal-green-400" />
            <span className="text-ink-400">$</span>
            <span className="text-signal-green-400 font-semibold">pip install schemasplint</span>
          </div>

          <button
            onClick={() => onSelectPage('quickstart')}
            className="px-5 py-2.5 rounded-xl bg-copper-600 hover:bg-copper-500 text-white font-semibold text-sm flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <span>Get Started in 5 Min</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="https://github.com/azeemtechdev/schemasplint"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-ink-100 dark:bg-ink-800 hover:bg-ink-200 dark:hover:bg-ink-700 text-ink-800 dark:text-ink-200 font-medium text-sm flex items-center gap-2 border border-ink-200 dark:border-ink-700 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href="https://pypi.org/project/schemasplint/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-ink-100 dark:bg-ink-800 hover:bg-ink-200 dark:hover:bg-ink-700 text-ink-800 dark:text-ink-200 font-medium text-sm flex items-center gap-2 border border-ink-200 dark:border-ink-700 transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-ink-400" />
            <span>PyPI Package</span>
          </a>
        </div>

        {/* Signature element: a diagnostic diff view, the core mental model of the tool */}
        <div className="mt-4 rounded-2xl border border-ink-800 bg-ink-950 overflow-hidden shadow-xl">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-ink-800 bg-ink-900/60">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-signal-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-copper-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-signal-green-500/70" />
            </div>
            <span className="ml-2 text-[11px] font-display text-ink-400 tracking-wide">
              guard.validate() — diagnostic trace
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-ink-800">
            {/* Before: raw LLM output with issues flagged */}
            <div className="p-4 font-mono text-[13px] leading-relaxed">
              <div className="text-[10px] uppercase tracking-wider text-signal-red-400 font-display font-semibold mb-2">
                Raw LLM output
              </div>
              <pre className="whitespace-pre-wrap break-words">
<span className="text-ink-500">```json</span>{'\n'}
<span className="text-ink-200">{'{'}</span>{'\n'}
<span className="text-ink-200">  "title": "Test Day",</span>{'\n'}
<span className="text-ink-200">  "tasks": [</span>{'\n'}
<span className="text-ink-200">    {'{'} "label": "Call", "priority": </span><span className="bg-signal-red-950 text-signal-red-300 px-0.5 rounded">"1"</span><span className="text-ink-200"> {'}'},</span>{'\n'}
<span className="bg-signal-red-950 text-signal-red-300 px-0.5 rounded">  ]{','}</span>{'\n'}
<span className="text-ink-200">{'}'}</span>{'\n'}
<span className="text-ink-500">```</span>
              </pre>
            </div>

            {/* After: repaired + validated */}
            <div className="p-4 font-mono text-[13px] leading-relaxed bg-ink-900/30">
              <div className="text-[10px] uppercase tracking-wider text-signal-green-400 font-display font-semibold mb-2">
                After Guard.validate(auto_repair=True)
              </div>
              <pre className="whitespace-pre-wrap break-words">
<span className="text-ink-200">{'{'}</span>{'\n'}
<span className="text-ink-200">  "title": "Test Day",</span>{'\n'}
<span className="text-ink-200">  "tasks": [</span>{'\n'}
<span className="text-ink-200">    {'{'} "label": "Call", "priority": </span><span className="bg-signal-green-950 text-signal-green-300 px-0.5 rounded">1</span><span className="text-ink-200"> {'}'}</span>{'\n'}
<span className="text-ink-200">  ]</span>{'\n'}
<span className="text-ink-200">{'}'}</span>
              </pre>
              <div className="mt-3 pt-3 border-t border-ink-800 text-[11px] text-ink-400 space-y-1">
                <div className="flex items-center gap-1.5 text-signal-green-400">
                  <CheckCircle2 className="w-3 h-3" /> Removed markdown code fences
                </div>
                <div className="flex items-center gap-1.5 text-signal-green-400">
                  <CheckCircle2 className="w-3 h-3" /> Removed trailing comma
                </div>
                <div className="flex items-center gap-1.5 text-signal-green-400">
                  <CheckCircle2 className="w-3 h-3" /> Coerced "1" → 1
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <h2 className="text-2xl font-bold text-ink-900 dark:text-white tracking-tight">
          Why SchemaSplint?
        </h2>
        <p className="text-ink-600 dark:text-ink-300 text-base leading-relaxed">
          Large Language Models (like Gemini, GPT, Claude) frequently return JSON output wrapped in markdown code fences, containing trailing commas, stringified numbers (such as <code className="text-copper-600 dark:text-copper-400 bg-copper-50 dark:bg-copper-950 px-1 py-0.5 rounded font-mono text-xs">&quot;5&quot;</code> instead of <code className="text-copper-600 dark:text-copper-400 bg-copper-50 dark:bg-copper-950 px-1 py-0.5 rounded font-mono text-xs">5</code>), or payloads that violate domain business rules standard schema validators cannot inspect.
        </p>

        {/* 4 Problem & Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-semibold text-sm">
              <FileCode2 className="w-4 h-4 text-copper-500" />
              <span>Markdown Code Fences</span>
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed">
              Strips <code className="font-mono text-[11px] text-copper-600 dark:text-copper-400">```json</code> block syntax and conversational intro/outro text cleanly before parsing.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-semibold text-sm">
              <Wrench className="w-4 h-4 text-copper-500" />
              <span>Formatting & Trailing Commas</span>
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed">
              Fixes trailing commas before <code className="font-mono text-[11px] text-copper-600 dark:text-copper-400">&#125;</code> or <code className="font-mono text-[11px] text-copper-600 dark:text-copper-400">&#93;</code> and handles unescaped characters gracefully.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-semibold text-sm">
              <Sparkles className="w-4 h-4 text-signal-green-500" />
              <span>Deterministic Type Coercion</span>
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed">
              Safely converts numeric strings like <code className="font-mono text-[11px] text-signal-green-600 dark:text-signal-green-400">&quot;42&quot;</code> to numbers without guessing ambiguous values.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-semibold text-sm">
              <Shield className="w-4 h-4 text-copper-500" />
              <span>Pluggable Business Rules</span>
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed">
              Enforce domain rules like range checks or schedule overlap prevention using <code className="font-mono text-[11px] text-copper-600 dark:text-copper-400">GuardrailRule</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Code Snippet - Simplest Usage */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-ink-900 dark:text-white tracking-tight">
            Simplest Usage
          </h2>
          <span className="text-xs text-ink-500 font-mono">Python 3.10+</span>
        </div>
        <p className="text-ink-600 dark:text-ink-300 text-sm">
          Wrap your target Pydantic schema in a <code className="font-mono font-bold text-copper-600 dark:text-copper-400">Guard</code> instance and validate raw LLM text in a single line:
        </p>

        <CodeBlock
          language="python"
          title="example.py"
          showLineNumbers={true}
          code={`from schemasplint import Guard
from pydantic import BaseModel

class Task(BaseModel):
    label: str
    priority: int

guard = Guard(schema=Task)
result = guard.validate(llm_output, auto_repair=True)
if result.success:
    print(result.parsed_data)`}
        />
      </section>

      {/* Benchmark Results Callout Box */}
      <section className="my-8 rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-ink-900 via-ink-900 to-ink-950 text-white border border-ink-800 shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-copper-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-2.5 mb-4 text-copper-400 font-mono text-xs font-bold uppercase tracking-wider">
          <TrendingUp className="w-4 h-4" />
          <span>Real-World Benchmark Results</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
          +40 Percentage Point Pass Rate Improvement
        </h3>

        <p className="text-ink-300 text-sm max-w-2xl leading-relaxed mb-6">
          Rigorously evaluated across <strong className="text-white">120 test cases</strong> spanning <strong className="text-white">10 LLM output failure categories</strong>:
        </p>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-ink-800/80 border border-ink-700/60">
            <div className="text-xs font-mono text-ink-400 mb-1">Raw LLM Output</div>
            <div className="text-3xl font-extrabold text-copper-400 font-mono">20%</div>
            <div className="text-[11px] text-ink-400 mt-1">Pass rate without repair</div>
          </div>

          <div className="p-4 rounded-xl bg-ink-800/80 border border-copper-500/40 bg-copper-950/20">
            <div className="text-xs font-mono text-copper-400 mb-1">With SchemaSplint</div>
            <div className="text-3xl font-extrabold text-signal-green-400 font-mono">60%</div>
            <div className="text-[11px] text-signal-green-300 mt-1">Pass rate with auto_repair=True</div>
          </div>

          <div className="p-4 rounded-xl bg-ink-800/80 border border-ink-700/60">
            <div className="text-xs font-mono text-ink-400 mb-1">Net Reliability Gain</div>
            <div className="text-3xl font-extrabold text-copper-400 font-mono">+40 pt</div>
            <div className="text-[11px] text-ink-400 mt-1">Percentage point boost</div>
          </div>
        </div>

        {/* Honest Guardrail Note */}
        <div className="p-4 rounded-xl bg-ink-800/60 border border-ink-700/80 text-xs text-ink-300 flex items-start gap-3">
          <Ban className="w-5 h-5 text-copper-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-semibold text-white">Honest Repair Boundary Guarantee:</span>
            <p className="text-ink-300 leading-relaxed">
              Test categories representing real business-rule violations or missing essential data correctly stay at <strong className="text-copper-400 font-mono">0% pass rate</strong> even after repair. SchemaSplint never guesses ambiguous values or silently hides genuine application defects.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Sandbox Simulator */}
      <section className="pt-4 border-t border-ink-200 dark:border-ink-800">
        <h2 className="text-2xl font-bold text-ink-900 dark:text-white tracking-tight mb-2">
          Try It In Your Browser
        </h2>
        <p className="text-ink-600 dark:text-ink-300 text-sm mb-4">
          Test messy LLM text inputs directly in this interactive simulator to see SchemaSplint&apos;s repair logs and validation outputs in action:
        </p>

        <InteractiveSandbox />
      </section>
    </div>
  );
};
