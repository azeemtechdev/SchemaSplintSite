import React from 'react';
import { 
  Layers, 
  CheckCircle2, 
  AlertOctagon, 
  Wrench, 
  ShieldAlert, 
  Database,
  Ban,
  Clock,
  Sliders,
  FileCode2
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export const CoreConceptsPage: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="space-y-3 pb-6 border-b border-ink-200 dark:border-ink-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-copper-50 dark:bg-copper-950/80 text-copper-700 dark:text-copper-300 text-xs font-mono font-bold">
          <Layers className="w-3.5 h-3.5 text-copper-500" />
          <span>ARCHITECTURE & DESIGN PHILOSOPHY</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white tracking-tight">
          Core Concepts
        </h1>
        <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">
          Understand how SchemaSplint performs deterministic JSON repair, Pydantic shape validation, pluggable business-rule evaluation, and SQLite logging.
        </p>
      </div>

      {/* Concept 1: Validation Engine */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-ink-900 dark:text-white font-bold text-xl">
          <CheckCircle2 className="w-5 h-5 text-copper-500" />
          <h2>1. Validation Engine (Pydantic v2)</h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          At its core, SchemaSplint uses <strong>Pydantic v2</strong> under the hood to check schema shape, type contracts, required fields, and nested structures. Because Pydantic is compiled in Rust, validation is exceptionally fast.
        </p>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          When <code className="font-mono text-xs text-copper-600 dark:text-copper-400">guard.validate()</code> runs, raw input is first sanitized and parsed into structured dictionaries, then passed directly to Pydantic&apos;s <code className="font-mono text-xs">model_validate()</code> method.
        </p>
      </section>

      {/* Concept 2: Error Types */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-2.5 text-ink-900 dark:text-white font-bold text-xl">
          <AlertOctagon className="w-5 h-5 text-copper-500" />
          <h2>2. Normalized Error Types</h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          Raw Pydantic or JSON decode exceptions are translated into standardized, scannable <code className="font-mono font-bold text-copper-600 dark:text-copper-400">FieldError</code> instances:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center justify-between font-mono font-bold text-xs text-copper-600 dark:text-copper-400">
              <span>MissingField</span>
              <span className="px-1.5 py-0.5 rounded bg-copper-100 dark:bg-copper-950 text-[10px]">Shape Error</span>
            </div>
            <p className="text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Raised when a field marked as non-optional in your Pydantic schema is omitted entirely from the LLM JSON payload.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center justify-between font-mono font-bold text-xs text-copper-600 dark:text-copper-400">
              <span>TypeMismatch</span>
              <span className="px-1.5 py-0.5 rounded bg-copper-100 dark:bg-copper-950 text-[10px]">Type Error</span>
            </div>
            <p className="text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Raised when a field is provided with an incompatible type (e.g. passing an object where an array was expected).
            </p>
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center justify-between font-mono font-bold text-xs text-copper-600 dark:text-copper-400">
              <span>MalformedJSON</span>
              <span className="px-1.5 py-0.5 rounded bg-copper-100 dark:bg-copper-950 text-[10px]">Syntax Error</span>
            </div>
            <p className="text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Raised when the input string cannot be parsed as JSON even after deterministic auto-repair passes.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center justify-between font-mono font-bold text-xs text-copper-600 dark:text-copper-400">
              <span>BusinessRuleViolation</span>
              <span className="px-1.5 py-0.5 rounded bg-copper-100 dark:bg-copper-950 text-[10px]">Domain Error</span>
            </div>
            <p className="text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Raised when JSON is valid and matches the Pydantic schema, but fails one of your attached <code className="font-mono text-[11px]">GuardrailRule</code> checks.
            </p>
          </div>
        </div>
      </section>

      {/* Concept 3: Deterministic Repair Engine */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-2.5 text-ink-900 dark:text-white font-bold text-xl">
          <Wrench className="w-5 h-5 text-copper-500" />
          <h2>3. Deterministic Repair Engine</h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          When <code className="font-mono text-xs font-bold text-signal-green-600 dark:text-signal-green-400">auto_repair=True</code> is passed, SchemaSplint executes a non-destructive pipeline of regex and formatting fixers:
        </p>

        <ul className="list-disc list-inside space-y-1.5 text-sm text-ink-700 dark:text-ink-300 font-mono bg-ink-50 dark:bg-ink-900/60 p-4 rounded-xl border border-ink-200 dark:border-ink-800">
          <li>Strips markdown code fences (<code className="text-copper-600 dark:text-copper-400">```json ... ```</code>)</li>
          <li>Removes conversational intro text (&quot;Here is your JSON response:&quot;)</li>
          <li>Strips trailing commas in objects and arrays (<code className="text-copper-600 dark:text-copper-400">&#123;&quot;a&quot;: 1,&#125;</code> &rarr; <code className="text-signal-green-600 dark:text-signal-green-400">&#123;&quot;a&quot;: 1&#125;</code>)</li>
          <li>Coerces numeric strings to numbers when the Pydantic field is an <code className="text-copper-600 dark:text-copper-400">int</code> or <code className="text-copper-600 dark:text-copper-400">float</code></li>
        </ul>

        {/* Strict Honesty Guarantee */}
        <div className="p-4 rounded-xl bg-copper-50 dark:bg-copper-950/40 border border-copper-200 dark:border-copper-900/60 text-xs text-copper-900 dark:text-copper-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-copper-800 dark:text-copper-300">
            <Ban className="w-4 h-4 text-copper-600 dark:text-copper-400" />
            <span>Strict Non-Guessing Policy</span>
          </div>
          <p className="leading-relaxed">
            SchemaSplint <strong>NEVER guesses at ambiguous values</strong>. For example, if a field expects an integer and the LLM returns the string <code className="font-mono font-bold text-copper-900 dark:text-copper-100">&quot;high&quot;</code>, repair will NOT convert it to <code className="font-mono font-bold text-copper-900 dark:text-copper-100">3</code> or guess a value. Furthermore, repair <strong>NEVER silently resolves a business-rule violation</strong>. It strictly fixes formatting defects.
          </p>
        </div>
      </section>

      {/* Concept 4: Pluggable Business Rules */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-2.5 text-ink-900 dark:text-white font-bold text-xl">
          <ShieldAlert className="w-5 h-5 text-copper-500" />
          <h2>4. Pluggable Business Rules (GuardrailRule)</h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          Schemas can check data structure, but they cannot verify complex relational domain logic. SchemaSplint provides a <code className="font-mono font-bold text-copper-600 dark:text-copper-400">GuardrailRule</code> base class with a <code className="font-mono text-xs">.check(data) -&gt; list[FieldError]</code> signature.
        </p>

        <p className="text-sm text-ink-600 dark:text-ink-300 font-semibold">
          Built-in Rules Included:
        </p>

        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-bold text-sm">
              <Clock className="w-4 h-4 text-copper-500" />
              <span>OverlapRule</span>
            </div>
            <p className="text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Inspects a list of time-based items (like calendar events or shifts) and flags any items with overlapping time ranges.
            </p>
            <CodeBlock
              language="python"
              code={`rule = OverlapRule(items_field="events", start_field="start_time", end_field="end_time")`}
            />
          </div>

          <div className="p-4 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white font-semibold text-sm">
              <Sliders className="w-4 h-4 text-signal-green-500" />
              <span>RangeRule</span>
            </div>
            <p className="text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Validates that a numeric field falls within inclusive minimum or maximum bounds.
            </p>
            <CodeBlock
              language="python"
              code={`rule = RangeRule(field="score", min_value=0, max_value=100)`}
            />
          </div>
        </div>

        <p className="text-sm text-ink-600 dark:text-ink-300 font-semibold pt-2">
          Writing Custom Business Rules:
        </p>

        <CodeBlock
          language="python"
          title="custom_rule.py"
          showLineNumbers={true}
          code={`from schemasplint import GuardrailRule, FieldError

class MinimumLengthRule(GuardrailRule):
    def __init__(self, field: str, min_len: int):
        self.field = field
        self.min_len = min_len

    def check(self, data: dict) -> list[FieldError]:
        val = data.get(self.field, "")
        if len(str(val)) < self.min_len:
            return [FieldError(
                error_type="BusinessRuleViolation",
                field=self.field,
                message=f"String must be at least {self.min_len} chars",
                provided_value=val
            )]
        return []`}
        />
      </section>

      {/* Concept 5: SQLite Logging */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-2.5 text-ink-900 dark:text-white font-bold text-xl">
          <Database className="w-5 h-5 text-teal-500" />
          <h2>5. SQLite Audit Logging (Logger)</h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          Monitor your LLM reliability over time with zero setup overhead. Pass a <code className="font-mono font-bold text-teal-600 dark:text-teal-400">Logger</code> instance into your Guard to automatically record every validation attempt to a local SQLite database file:
        </p>

        <CodeBlock
          language="python"
          title="logging_example.py"
          showLineNumbers={true}
          code={`from schemasplint import Guard, Logger

logger = Logger(db_path="schemasplint.db")
guard = Guard(schema=Task, logger=logger)

# Run validations as usual...
result = guard.validate(raw_text, auto_repair=True)

# Query aggregate stats across all attempts
stats = logger.get_summary()
print(stats)
# Returns: {
#   "total_attempts": 120,
#   "pass_rate": 0.60,
#   "repair_rate": 0.40,
#   "avg_duration_ms": 1.42
# }`}
        />
      </section>
    </div>
  );
};
