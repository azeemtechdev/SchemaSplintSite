import React from 'react';
import { Zap, CheckCircle2, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { PageId } from '../types';

interface QuickstartPageProps {
  onSelectPage: (id: PageId) => void;
}

export const QuickstartPage: React.FC<QuickstartPageProps> = ({ onSelectPage }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="space-y-3 pb-6 border-b border-ink-200 dark:border-ink-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-copper-50 dark:bg-copper-950/80 text-copper-700 dark:text-copper-300 text-xs font-mono font-bold">
          <Zap className="w-3.5 h-3.5 text-copper-500" />
          <span>5-MINUTE TUTORIAL</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white tracking-tight">
          Quickstart Guide
        </h1>
        <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">
          Learn how to define a schema, wrap it in a Guard, and safely process raw LLM outputs in 4 easy steps.
        </p>
      </div>

      {/* Step 1 */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-copper-600 text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs">
            1
          </div>
          <h2 className="text-xl font-bold text-ink-900 dark:text-white">
            Define a Pydantic Schema
          </h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          Start by defining standard Pydantic models for the structured data you expect the LLM to return. Use standard Python type hints (<code className="font-mono text-xs">str</code>, <code className="font-mono text-xs">int</code>, <code className="font-mono text-xs">list</code>, etc.).
        </p>

        <CodeBlock
          language="python"
          title="step1_schema.py"
          showLineNumbers={true}
          code={`from pydantic import BaseModel

class Task(BaseModel):
    label: str
    priority: int
    tags: list[str] = []`}
        />
      </section>

      {/* Step 2 */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-copper-600 text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs">
            2
          </div>
          <h2 className="text-xl font-bold text-ink-900 dark:text-white">
            Create a Guard Instance
          </h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          Instantiate a <code className="font-mono font-bold text-copper-600 dark:text-copper-400">Guard</code> object passing your target Pydantic class as the <code className="font-mono text-xs">schema</code> argument.
        </p>

        <CodeBlock
          language="python"
          title="step2_guard.py"
          showLineNumbers={true}
          code={`from schemasplint import Guard

# Initialize guard with your Task model
guard = Guard(schema=Task)`}
        />
      </section>

      {/* Step 3 */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-copper-600 text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs">
            3
          </div>
          <h2 className="text-xl font-bold text-ink-900 dark:text-white">
            Call guard.validate()
          </h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          Pass the raw text string returned by your LLM (whether Gemini, GPT, or Claude) into <code className="font-mono text-xs">guard.validate()</code> with <code className="font-mono font-bold text-signal-green-600 dark:text-signal-green-400">auto_repair=True</code> to automatically fix markdown fences and trailing commas:
        </p>

        <CodeBlock
          language="python"
          title="step3_validate.py"
          showLineNumbers={true}
          code={`raw_llm_text = """
Here is your task object:
\`\`\`json
{
  "label": "Upgrade database cluster",
  "priority": "1",
}
\`\`\`
"""

result = guard.validate(raw_llm_text, auto_repair=True)`}
        />
      </section>

      {/* Step 4 */}
      <section className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-copper-600 text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs">
            4
          </div>
          <h2 className="text-xl font-bold text-ink-900 dark:text-white">
            Inspect ValidationResult &amp; FieldErrors
          </h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
          Check <code className="font-mono font-bold text-copper-600 dark:text-copper-400">result.success</code>. If <code className="font-mono text-xs">True</code>, read <code className="font-mono text-xs">result.parsed_data</code> (a validated instance of your Pydantic model). If <code className="font-mono text-xs">False</code>, iterate over <code className="font-mono text-xs">result.errors</code> (a list of <code className="font-mono text-xs">FieldError</code> objects):
        </p>

        <CodeBlock
          language="python"
          title="step4_handle_result.py"
          showLineNumbers={true}
          code={`if result.success:
    # Access strongly typed Pydantic object
    task = result.parsed_data
    print(f"Success! Task: {task.label}, Priority: {task.priority}")
    if result.repaired:
        print(f"Repairs applied: {result.repair_changes}")
else:
    # Inspect detailed field errors
    print("Validation failed!")
    for err in result.errors:
        print(f"[{err.error_type}] Field '{err.field}': {err.message}")
        print(f"  Provided value: {err.provided_value}")`}
        />
      </section>

      {/* Complete Working Example Box */}
      <section className="p-6 rounded-2xl bg-ink-900 text-ink-100 border border-ink-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-white text-base">
            <ShieldCheck className="w-5 h-5 text-copper-400" />
            <span>Complete Executable Script</span>
          </div>
          <span className="text-xs font-mono text-ink-400">copy &amp; paste</span>
        </div>

        <CodeBlock
          language="python"
          title="main.py"
          showLineNumbers={true}
          code={`from pydantic import BaseModel
from schemasplint import Guard

class Task(BaseModel):
    label: str
    priority: int

# 1. Initialize Guard
guard = Guard(schema=Task)

# 2. Raw output from LLM
raw_output = """\`\`\`json
{
  "label": "Fix OAuth callback",
  "priority": "2",
}
\`\`\`"""

# 3. Validate and auto-repair
result = guard.validate(raw_output, auto_repair=True)

# 4. Handle result
if result.success:
    print("Parsed Data:", result.parsed_data)
else:
    print("Errors:", result.errors)`}
        />

        <div className="flex items-center justify-between pt-2 text-xs">
          <span className="text-ink-400">Next up: Explore deep architecture &amp; custom business rules</span>
          <button
            onClick={() => onSelectPage('core-concepts')}
            className="text-copper-400 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>Read Core Concepts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
