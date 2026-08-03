import React, { useState } from 'react';
import { Play, RotateCcw, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, Sparkles, Sliders } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

interface Preset {
  id: string;
  name: string;
  description: string;
  rawInput: string;
  schema: string;
  ruleApplied?: string;
}

const PRESETS: Preset[] = [
  {
    id: 'fences_trailing',
    name: 'Markdown Fences & Trailing Comma',
    description: 'Messy text with ```json code block, conversational lead-in, and trailing comma.',
    rawInput: `Here is the requested task object from Gemini:
\`\`\`json
{
  "label": "Deploy to production",
  "priority": "1",
}
\`\`\``,
    schema: `class Task(BaseModel):
    label: str
    priority: int`,
  },
  {
    id: 'numeric_coercion',
    name: 'Numeric String Coercion',
    description: 'LLM returned priority as string "5" when schema expects an integer.',
    rawInput: `{"label": "Review security audit", "priority": "5"}`,
    schema: `class Task(BaseModel):
    label: str
    priority: int`,
  },
  {
    id: 'overlap_violation',
    name: 'Business Rule Violation (OverlapRule)',
    description: 'Valid JSON, but time slots overlap! Repair correctly does NOT mask business errors.',
    rawInput: `[
  {"title": "Sprint Planning", "start_time": "09:00", "end_time": "10:30"},
  {"title": "Design Review", "start_time": "10:00", "end_time": "11:00"}
]`,
    schema: `class Event(BaseModel):
    title: str
    start_time: str
    end_time: str

guard = Guard(schema=Event, rules=[OverlapRule("events")])`,
    ruleApplied: 'OverlapRule',
  },
];

export const InteractiveSandbox: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<Preset>(PRESETS[0]);
  const [inputCode, setInputCode] = useState<string>(PRESETS[0].rawInput);
  const [autoRepair, setAutoRepair] = useState<boolean>(true);
  const [evaluated, setEvaluated] = useState<boolean>(false);

  const handleSelectPreset = (preset: Preset) => {
    setSelectedPreset(preset);
    setInputCode(preset.rawInput);
    setEvaluated(false);
  };

  const runSimulation = () => {
    setEvaluated(true);
  };

  // Compute simulated result
  const getSimulationResult = () => {
    if (selectedPreset.id === 'fences_trailing') {
      if (autoRepair) {
        return {
          success: true,
          repaired: true,
          repairChanges: [
            'Removed conversational wrapper text & markdown ```json fences',
            'Removed trailing comma before object closing brace',
            'Coerced string "1" to integer 1 for field priority',
          ],
          parsedData: '{\n  "label": "Deploy to production",\n  "priority": 1\n}',
          errors: [],
        };
      } else {
        return {
          success: false,
          repaired: false,
          repairChanges: [],
          parsedData: null,
          errors: [
            {
              error_type: 'MalformedJSON',
              field: 'root',
              message: 'Invalid JSON: Expected property name or } near markdown fence / trailing comma',
              provided_value: inputCode.slice(0, 30) + '...',
            },
          ],
        };
      }
    }

    if (selectedPreset.id === 'numeric_coercion') {
      if (autoRepair) {
        return {
          success: true,
          repaired: true,
          repairChanges: ['Coerced string "5" to int 5 for field "priority"'],
          parsedData: '{\n  "label": "Review security audit",\n  "priority": 5\n}',
          errors: [],
        };
      } else {
        return {
          success: false,
          repaired: false,
          repairChanges: [],
          parsedData: null,
          errors: [
            {
              error_type: 'TypeMismatch',
              field: 'priority',
              message: 'Input should be a valid integer, got string "5"',
              provided_value: '"5"',
            },
          ],
        };
      }
    }

    // Overlap violation
    return {
      success: false,
      repaired: autoRepair,
      repairChanges: autoRepair ? ['Parsed valid JSON structure successfully'] : [],
      parsedData: null,
      errors: [
        {
          error_type: 'BusinessRuleViolation',
          field: 'events',
          message: 'OverlapRule failure: Item "Design Review" (10:00-11:00) overlaps with "Sprint Planning" (09:00-10:30)',
          provided_value: '[09:00-10:30 vs 10:00-11:00]',
        },
      ],
    };
  };

  const result = getSimulationResult();

  return (
    <div className="my-8 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-lg overflow-hidden">
      {/* Sandbox Header */}
      <div className="p-4 sm:p-6 bg-ink-50 dark:bg-ink-950/70 border-b border-ink-200 dark:border-ink-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-copper-100 dark:bg-copper-950 text-copper-600 dark:text-copper-400">
              <Sliders className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-ink-900 dark:text-white text-base">
              Repair & Guard Walkthrough
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-signal-green-100 dark:bg-signal-green-950 text-signal-green-700 dark:text-signal-green-300 rounded font-bold border border-signal-green-200 dark:border-signal-green-800">
              Simulated
            </span>
          </div>
          <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">
            Illustrates real output from SchemaSplint's test suite for 3 common scenarios. This
            is a scripted walkthrough, not a live Python interpreter — edits to the text below
            won't change the result. To try your own input, run SchemaSplint locally (see
            Quickstart).
          </p>
        </div>

        {/* Preset Selector Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedPreset.id === p.id
                  ? 'bg-copper-600 text-white shadow-xs'
                  : 'bg-white dark:bg-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 border border-ink-200 dark:border-ink-700'
              }`}
            >
              {p.name.split(' ')[0]} {p.name.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Input LLM raw output & Guard configuration */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>RAW LLM OUTPUT (Messy Text)</span>
            </label>
            <span className="text-[11px] text-ink-400">{selectedPreset.description}</span>
          </div>

          <textarea
            value={inputCode}
            readOnly
            rows={5}
            className="w-full font-mono text-xs p-3.5 rounded-xl border border-ink-300 dark:border-ink-700 bg-ink-900 text-ink-100 cursor-default"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-ink-50 dark:bg-ink-800/40 border border-ink-200 dark:border-ink-800">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-ink-700 dark:text-ink-300">
              <input
                type="checkbox"
                checked={autoRepair}
                onChange={(e) => {
                  setAutoRepair(e.target.checked);
                  setEvaluated(false);
                }}
                className="w-4 h-4 rounded text-copper-600 focus:ring-copper-500"
              />
              <span>Enable auto_repair=True</span>
            </label>

            <button
              onClick={runSimulation}
              className="px-4 py-2 rounded-lg bg-copper-600 hover:bg-copper-500 text-white font-medium text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Validate & Repair</span>
            </button>
          </div>
        </div>

        {/* Right: Guard Result Output */}
        <div className="space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider">
                GUARD RESULT (ValidationResult)
              </span>
              {evaluated && (
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${
                    result.success
                      ? 'bg-signal-green-100 dark:bg-signal-green-950 text-signal-green-700 dark:text-signal-green-300 border border-signal-green-300 dark:border-signal-green-800'
                      : 'bg-copper-100 dark:bg-copper-950 text-copper-800 dark:text-copper-300 border border-copper-300 dark:border-copper-800'
                  }`}
                >
                  {result.success ? (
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
              )}
            </div>

            {!evaluated ? (
              <div className="h-56 flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-ink-200 dark:border-ink-800 text-center text-ink-400">
                <ShieldCheck className="w-8 h-8 text-ink-300 dark:text-ink-700 mb-2" />
                <p className="text-xs font-medium">Click &quot;Validate &amp; Repair&quot; to test SchemaSplint</p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Repair Metadata log */}
                {result.repaired && result.repairChanges.length > 0 && (
                  <div className="p-3 rounded-xl bg-copper-50/80 dark:bg-copper-950/40 border border-copper-200 dark:border-copper-800/80 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-copper-800 dark:text-copper-300 mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>repaired = True ({result.repairChanges.length} fixes applied)</span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-ink-600 dark:text-ink-300 font-mono text-[11px]">
                      {result.repairChanges.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Parsed Data or Errors */}
                {result.success && result.parsedData ? (
                  <div>
                    <span className="text-[11px] font-mono text-ink-500 font-semibold">
                      result.parsed_data:
                    </span>
                    <pre className="mt-1 p-3 rounded-xl bg-ink-900 text-signal-green-400 font-mono text-xs overflow-x-auto">
                      {result.parsedData}
                    </pre>
                  </div>
                ) : (
                  <div>
                    <span className="text-[11px] font-mono text-copper-600 dark:text-copper-400 font-semibold">
                      result.errors ({result.errors.length} FieldError object{result.errors.length > 1 ? 's' : ''}):
                    </span>
                    <div className="mt-1 space-y-2">
                      {result.errors.map((err, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-copper-50 dark:bg-copper-950/40 border border-copper-200 dark:border-copper-900/60 text-xs"
                        >
                          <div className="flex items-center justify-between font-mono font-bold text-copper-900 dark:text-copper-200">
                            <span>{err.error_type}</span>
                            <span className="text-[10px] bg-copper-200/60 dark:bg-copper-900 px-1.5 py-0.5 rounded text-copper-900 dark:text-copper-100">
                              field: &quot;{err.field}&quot;
                            </span>
                          </div>
                          <p className="mt-1 text-ink-700 dark:text-ink-300 text-[11px]">
                            {err.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
