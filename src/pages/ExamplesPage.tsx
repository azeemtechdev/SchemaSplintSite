import React, { useState } from 'react';
import { Code, CheckCircle2, AlertTriangle, Sparkles, FileText, ArrowRight } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { ExampleCase } from '../types';

const WORKED_EXAMPLES: ExampleCase[] = [
  {
    id: 'example-1',
    title: 'Markdown Fence & Trailing Comma Auto-Repair',
    subtitle: 'Fixing messy LLM text wrappers, code fences, and invalid trailing commas automatically.',
    badge: 'Auto-Repair',
    schemaCode: `from pydantic import BaseModel
from schemasplint import Guard

class Product(BaseModel):
    id: str
    name: str
    price: float
    in_stock: bool

guard = Guard(schema=Product)`,
    rawInput: `Sure! Here is the JSON representation for the product you requested:

\`\`\`json
{
  "id": "prod_9841",
  "name": "Mechanical Keyboard",
  "price": "129.99",
  "in_stock": true,
}
\`\`\`

Let me know if you need anything else!`,
    executionCode: `result = guard.validate(raw_llm_text, auto_repair=True)`,
    resultSuccess: true,
    repaired: true,
    repairChanges: [
      'Stripped conversational intro text and ```json code fence block',
      'Removed trailing comma after "in_stock": true',
      'Coerced numeric string "129.99" to float 129.99 for field "price"'
    ],
    outputJson: `{
  "id": "prod_9841",
  "name": "Mechanical Keyboard",
  "price": 129.99,
  "in_stock": true
}`
  },
  {
    id: 'example-2',
    title: 'Missing Field Validation Failure',
    subtitle: 'Detecting when an LLM omits an essential required property from its payload.',
    badge: 'Validation Failure',
    schemaCode: `from pydantic import BaseModel
from schemasplint import Guard

class UserProfile(BaseModel):
    username: str
    email: str
    age: int

guard = Guard(schema=UserProfile)`,
    rawInput: `\`\`\`json
{
  "username": "dev_alex",
  "age": 28
}
\`\`\``,
    executionCode: `result = guard.validate(raw_llm_text, auto_repair=True)`,
    resultSuccess: false,
    repaired: true,
    repairChanges: ['Stripped markdown ```json code fence block'],
    errors: [
      {
        error_type: 'MissingField',
        field: 'email',
        message: 'Field required by UserProfile schema but missing from JSON object',
        provided_value: 'None (Field omitted by LLM)'
      }
    ]
  },
  {
    id: 'example-3',
    title: 'OverlapRule Business-Rule Failure',
    subtitle: 'Flagging schedule conflicts in time-based list items using custom GuardrailRule.',
    badge: 'Business Rule',
    schemaCode: `from pydantic import BaseModel
from schemasplint import Guard, OverlapRule

class Event(BaseModel):
    title: str
    start_time: str
    end_time: str

class Schedule(BaseModel):
    events: list[Event]

guard = Guard(
    schema=Schedule,
    rules=[OverlapRule(items_field="events", start_field="start_time", end_field="end_time")]
)`,
    rawInput: `\`\`\`json
{
  "events": [
    {"title": "Team Standup", "start_time": "09:00", "end_time": "09:30"},
    {"title": "Architecture Review", "start_time": "09:15", "end_time": "10:15"}
  ]
}
\`\`\``,
    executionCode: `result = guard.validate(raw_llm_text, auto_repair=True)`,
    resultSuccess: false,
    repaired: true,
    repairChanges: ['Stripped markdown ```json code fence block'],
    errors: [
      {
        error_type: 'BusinessRuleViolation',
        field: 'events',
        message: 'OverlapRule failure: Event "Architecture Review" (09:15-10:15) overlaps with "Team Standup" (09:00-09:30)',
        provided_value: '[09:00-09:30 vs 09:15-10:15]'
      }
    ]
  }
];

export const ExamplesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(WORKED_EXAMPLES[0].id);

  const selectedExample = WORKED_EXAMPLES.find((ex) => ex.id === activeTab) || WORKED_EXAMPLES[0];

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="space-y-3 pb-6 border-b border-ink-200 dark:border-ink-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-copper-50 dark:bg-copper-950/80 text-copper-700 dark:text-copper-300 text-xs font-mono font-bold">
          <Code className="w-3.5 h-3.5 text-copper-500" />
          <span>WORKED DEMONSTRATIONS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white tracking-tight">
          Worked Examples
        </h1>
        <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">
          Real-world scenarios demonstrating messy LLM responses, repair transformations, and error handling.
        </p>
      </div>

      {/* Tab Selectors */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-ink-100 dark:bg-ink-800/80 border border-ink-200 dark:border-ink-700/60">
        {WORKED_EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            onClick={() => setActiveTab(ex.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === ex.id
                ? 'bg-white dark:bg-ink-900 text-copper-600 dark:text-copper-400 shadow-xs border border-ink-200/80 dark:border-ink-700'
                : 'text-ink-600 dark:text-ink-400 hover:text-ink-900 dark:hover:text-white'
            }`}
          >
            {ex.title.split(' ')[0]} {ex.title.split(' ')[1]} {ex.title.split(' ')[2]}
          </button>
        ))}
      </div>

      {/* Active Example Card */}
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-copper-100 dark:bg-copper-950 text-copper-700 dark:text-copper-300 rounded border border-copper-200 dark:border-copper-800">
              {selectedExample.badge}
            </span>
            <h2 className="text-xl font-bold text-ink-900 dark:text-white">
              {selectedExample.title}
            </h2>
          </div>
          <p className="text-sm text-ink-500 dark:text-ink-400">
            {selectedExample.subtitle}
          </p>
        </div>

        {/* 2-Column Grid: Left Input/Schema, Right Result */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-mono font-bold text-ink-400 uppercase tracking-wider">
                1. Schema Definition &amp; Setup
              </span>
              <CodeBlock
                language="python"
                title="schema.py"
                showLineNumbers={true}
                code={selectedExample.schemaCode}
              />
            </div>

            <div>
              <span className="text-xs font-mono font-bold text-ink-400 uppercase tracking-wider">
                2. Raw Messy LLM Input String
              </span>
              <CodeBlock
                language="text"
                title="raw_input.txt"
                code={selectedExample.rawInput}
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-mono font-bold text-ink-400 uppercase tracking-wider">
                3. Execution
              </span>
              <CodeBlock
                language="python"
                title="execution.py"
                code={selectedExample.executionCode}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-bold text-ink-400 uppercase tracking-wider">
                  4. ValidationResult Inspection
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${
                    selectedExample.resultSuccess
                      ? 'bg-signal-green-100 dark:bg-signal-green-950 text-signal-green-700 dark:text-signal-green-300 border border-signal-green-300 dark:border-signal-green-800'
                      : 'bg-copper-100 dark:bg-copper-950 text-copper-800 dark:text-copper-300 border border-copper-300 dark:border-copper-800'
                  }`}
                >
                  {selectedExample.resultSuccess ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>result.success = True</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>result.success = False</span>
                    </>
                  )}
                </span>
              </div>

              {/* Repair Log */}
              {selectedExample.repaired && selectedExample.repairChanges && (
                <div className="my-3 p-3 rounded-xl bg-copper-50 dark:bg-copper-950/40 border border-copper-200 dark:border-copper-800/80 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-copper-800 dark:text-copper-300 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Auto-Repair Audit Trail</span>
                  </div>
                  <ul className="list-disc list-inside space-y-0.5 text-ink-600 dark:text-ink-300 font-mono text-[11px]">
                    {selectedExample.repairChanges.map((change, i) => (
                      <li key={i}>{change}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Parsed Output JSON or FieldErrors */}
              {selectedExample.resultSuccess && selectedExample.outputJson ? (
                <CodeBlock
                  language="json"
                  title="result.parsed_data"
                  code={selectedExample.outputJson}
                />
              ) : (
                <div className="mt-3 space-y-2">
                  <span className="text-xs font-mono font-semibold text-copper-600 dark:text-copper-400">
                    result.errors:
                  </span>
                  {selectedExample.errors?.map((err, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-copper-50 dark:bg-copper-950/40 border border-copper-200 dark:border-copper-900/60 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-mono font-bold text-copper-900 dark:text-copper-200">
                        <span>{err.error_type}</span>
                        <span className="px-1.5 py-0.5 rounded bg-copper-200/60 dark:bg-copper-900 text-copper-900 dark:text-copper-100 text-[10px]">
                          field: &quot;{err.field}&quot;
                        </span>
                      </div>
                      <p className="text-ink-700 dark:text-ink-300">
                        {err.message}
                      </p>
                      <div className="pt-1 font-mono text-[11px] text-ink-500">
                        Provided value: <span className="text-copper-700 dark:text-copper-300">{err.provided_value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
