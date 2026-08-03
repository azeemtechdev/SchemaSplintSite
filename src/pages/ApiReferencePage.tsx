import React from 'react';
import { BookOpen, Code2, ChevronRight, Hash, Layers } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export const ApiReferencePage: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="space-y-3 pb-6 border-b border-ink-200 dark:border-ink-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-copper-50 dark:bg-copper-950/80 text-copper-700 dark:text-copper-300 text-xs font-mono font-bold">
          <BookOpen className="w-3.5 h-3.5 text-copper-500" />
          <span>API SPECIFICATIONS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white tracking-tight">
          API Reference
        </h1>
        <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">
          Complete parameter signatures, return types, and class specifications for SchemaSplint.
        </p>
      </div>

      {/* Quick API Jump Links */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="text-ink-400">JUMP TO:</span>
        <a href="#guard" className="px-2.5 py-1 rounded bg-ink-100 dark:bg-ink-800 text-copper-600 dark:text-copper-400 hover:underline">
          Guard
        </a>
        <a href="#validation-result" className="px-2.5 py-1 rounded bg-ink-100 dark:bg-ink-800 text-copper-600 dark:text-copper-400 hover:underline">
          ValidationResult
        </a>
        <a href="#field-error" className="px-2.5 py-1 rounded bg-ink-100 dark:bg-ink-800 text-copper-600 dark:text-copper-400 hover:underline">
          FieldError
        </a>
        <a href="#guardrail-rule" className="px-2.5 py-1 rounded bg-ink-100 dark:bg-ink-800 text-copper-600 dark:text-copper-400 hover:underline">
          GuardrailRule
        </a>
        <a href="#overlap-rule" className="px-2.5 py-1 rounded bg-ink-100 dark:bg-ink-800 text-copper-600 dark:text-copper-400 hover:underline">
          OverlapRule
        </a>
        <a href="#range-rule" className="px-2.5 py-1 rounded bg-ink-100 dark:bg-ink-800 text-copper-600 dark:text-copper-400 hover:underline">
          RangeRule
        </a>
        <a href="#logger" className="px-2.5 py-1 rounded bg-ink-100 dark:bg-ink-800 text-copper-600 dark:text-copper-400 hover:underline">
          Logger
        </a>
      </div>

      {/* 1. Guard */}
      <section id="guard" className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800 scroll-mt-24">
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-ink-900 dark:text-white">
          <Hash className="w-5 h-5 text-copper-500" />
          <span>Guard</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          The main validator class that wraps a Pydantic schema, executes auto-repair passes, and applies business rules.
        </p>

        <CodeBlock
          language="python"
          code={`class Guard:
    def __init__(
        self,
        schema: type[BaseModel],
        rules: list[GuardrailRule] | None = None,
        logger: Logger | None = None
    )`}
        />

        <div className="space-y-3">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink-400">
            CONSTRUCTOR PARAMETERS
          </h4>
          <div className="overflow-x-auto border border-ink-200 dark:border-ink-800 rounded-xl">
            <table className="w-full text-left text-xs text-ink-700 dark:text-ink-300">
              <thead className="bg-ink-50 dark:bg-ink-900/60 font-mono text-[11px] uppercase border-b border-ink-200 dark:border-ink-800">
                <tr>
                  <th className="p-3 font-semibold">Param</th>
                  <th className="p-3 font-semibold">Type</th>
                  <th className="p-3 font-semibold">Default</th>
                  <th className="p-3 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-200 dark:divide-ink-800 font-mono">
                <tr>
                  <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">schema</td>
                  <td className="p-3 text-ink-500">type[BaseModel]</td>
                  <td className="p-3 text-ink-400">Required</td>
                  <td className="p-3 font-sans">Target Pydantic v2 model class.</td>
                </tr>
                <tr>
                  <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">rules</td>
                  <td className="p-3 text-ink-500">list[GuardrailRule] | None</td>
                  <td className="p-3 text-ink-400">None</td>
                  <td className="p-3 font-sans">Optional list of business rules to check.</td>
                </tr>
                <tr>
                  <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">logger</td>
                  <td className="p-3 text-ink-500">Logger | None</td>
                  <td className="p-3 text-ink-400">None</td>
                  <td className="p-3 font-sans">Optional SQLite logger instance.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Guard.validate method */}
        <div className="pt-2 space-y-3">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink-400">
            METHODS
          </h4>
          <CodeBlock
            language="python"
            code={`def validate(self, raw_output: str, auto_repair: bool = False) -> ValidationResult`}
          />
          <p className="text-xs text-ink-600 dark:text-ink-400">
            Executes validation against <code className="font-mono">raw_output</code>. If <code className="font-mono text-signal-green-600 dark:text-signal-green-400">auto_repair=True</code>, strips markdown code fences, removes trailing commas, and coerces stringified numbers before schema validation.
          </p>
        </div>
      </section>

      {/* 2. ValidationResult */}
      <section id="validation-result" className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800 scroll-mt-24">
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-ink-900 dark:text-white">
          <Hash className="w-5 h-5 text-copper-500" />
          <span>ValidationResult</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          Dataclass returned by <code className="font-mono text-xs">guard.validate()</code> containing final validation status, parsed object, and repair metadata.
        </p>

        <CodeBlock
          language="python"
          code={`@dataclass
class ValidationResult:
    success: bool
    errors: list[FieldError]
    raw_input: str
    parsed_data: BaseModel | None
    repaired: bool
    repair_changes: list[str]`}
        />

        <div className="overflow-x-auto border border-ink-200 dark:border-ink-800 rounded-xl">
          <table className="w-full text-left text-xs text-ink-700 dark:text-ink-300">
            <thead className="bg-ink-50 dark:bg-ink-900/60 font-mono text-[11px] uppercase border-b border-ink-200 dark:border-ink-800">
              <tr>
                <th className="p-3 font-semibold">Attribute</th>
                <th className="p-3 font-semibold">Type</th>
                <th className="p-3 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-200 dark:divide-ink-800 font-mono">
              <tr>
                <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">success</td>
                <td className="p-3 text-ink-500">bool</td>
                <td className="p-3 font-sans">True if JSON is valid, matches schema shape, and passes all rules.</td>
              </tr>
              <tr>
                <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">errors</td>
                <td className="p-3 text-ink-500">list[FieldError]</td>
                <td className="p-3 font-sans">List of FieldError instances if validation or rules failed.</td>
              </tr>
              <tr>
                <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">raw_input</td>
                <td className="p-3 text-ink-500">str</td>
                <td className="p-3 font-sans">The original unparsed raw LLM string.</td>
              </tr>
              <tr>
                <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">parsed_data</td>
                <td className="p-3 text-ink-500">BaseModel | None</td>
                <td className="p-3 font-sans">Validated Pydantic instance if success is True; otherwise None.</td>
              </tr>
              <tr>
                <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">repaired</td>
                <td className="p-3 text-ink-500">bool</td>
                <td className="p-3 font-sans">True if any repair transformation was performed on the raw text.</td>
              </tr>
              <tr>
                <td className="p-3 text-copper-600 dark:text-copper-400 font-bold">repair_changes</td>
                <td className="p-3 text-ink-500">list[str]</td>
                <td className="p-3 font-sans">Human-readable log descriptions of repair steps taken.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. FieldError */}
      <section id="field-error" className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800 scroll-mt-24">
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-ink-900 dark:text-white">
          <Hash className="w-5 h-5 text-copper-500" />
          <span>FieldError</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          Represents an individual field-level validation or business-rule failure.
        </p>

        <CodeBlock
          language="python"
          code={`@dataclass
class FieldError:
    error_type: str  # MissingField | TypeMismatch | MalformedJSON | BusinessRuleViolation
    field: str
    message: str
    provided_value: Any`}
        />
      </section>

      {/* 4. GuardrailRule */}
      <section id="guardrail-rule" className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800 scroll-mt-24">
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-ink-900 dark:text-white">
          <Hash className="w-5 h-5 text-copper-500" />
          <span>GuardrailRule (Abstract Base Class)</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          Abstract base class for writing custom business-rule checkers.
        </p>

        <CodeBlock
          language="python"
          code={`class GuardrailRule(ABC):
    @abstractmethod
    def check(self, data: dict[str, Any]) -> list[FieldError]:
        """Inspect data dictionary and return a list of FieldError objects."""
        pass`}
        />
      </section>

      {/* 5. OverlapRule */}
      <section id="overlap-rule" className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800 scroll-mt-24">
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-ink-900 dark:text-white">
          <Hash className="w-5 h-5 text-copper-500" />
          <span>OverlapRule</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          Built-in rule that checks a list of time-based items for overlapping time ranges.
        </p>

        <CodeBlock
          language="python"
          code={`class OverlapRule(GuardrailRule):
    def __init__(
        self,
        items_field: str,
        start_field: str = "start_time",
        end_field: str = "end_time"
    )`}
        />
      </section>

      {/* 6. RangeRule */}
      <section id="range-rule" className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800 scroll-mt-24">
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-ink-900 dark:text-white">
          <Hash className="w-5 h-5 text-copper-500" />
          <span>RangeRule</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          Built-in rule that checks if a numeric field falls within min/max bounds.
        </p>

        <CodeBlock
          language="python"
          code={`class RangeRule(GuardrailRule):
    def __init__(
        self,
        field: str,
        min_value: float | int | None = None,
        max_value: float | int | None = None
    )`}
        />
      </section>

      {/* 7. Logger */}
      <section id="logger" className="space-y-4 pt-4 border-t border-ink-200 dark:border-ink-800 scroll-mt-24">
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-ink-900 dark:text-white">
          <Hash className="w-5 h-5 text-teal-500" />
          <span>Logger</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300">
          SQLite logger class that writes validation attempt telemetry to a local database.
        </p>

        <CodeBlock
          language="python"
          code={`class Logger:
    def __init__(self, db_path: str = "schemasplint.db"):
        ...

    def log_attempt(
        self,
        schema_name: str,
        success: bool,
        error_types: list[str],
        repaired: bool,
        duration_ms: float
    ) -> None:
        ...

    def get_summary(self) -> dict[str, Any]:
        """Returns pass rate, repair rate, total attempts, and average duration."""
        ...`}
        />
      </section>
    </div>
  );
};
