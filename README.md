# SchemaSplint

Validate and auto-repair JSON output from LLMs before it breaks your application.

[![PyPI](https://img.shields.io/badge/pypi-schemasplint-blue)](https://pypi.org/project/schemasplint/)
[![Python](https://img.shields.io/badge/python-3.10%2B-blue)](https://www.python.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## Why

Large Language Models (Gemini, GPT, Claude, etc.) frequently return JSON output that's technically broken in predictable ways:

- Wrapped in ` ```json ` markdown code fences
- Containing trailing commas
- With stringified numbers (`"5"` instead of `5`)
- Violating domain rules that a schema alone can't check (e.g. two meetings overlapping in time)

SchemaSplint sits between your LLM call and your application code. It validates raw output against a schema, applies deterministic repair for common formatting mistakes, and checks custom business rules — all without ever guessing at ambiguous values or silently hiding a real problem.

## Benchmark Results

Tested against 120 programmatically generated examples across 10 known LLM-output failure categories (markdown fences, trailing commas, conversational wrapper text, numeric-string type mismatches, missing fields, broken syntax, and business-rule violations).

- **Pass rate without repair:** 20.0%
- **Pass rate with SchemaSplint auto-repair:** 60.0%
- **Improvement:** +40.0 percentage points

Categories representing real business-rule violations or missing data correctly stay at 0% even after repair — SchemaSplint never guesses ambiguous values or silently hides a genuine defect.

Reproduce this yourself:
```bash
python benchmark/generate_corpus.py
python benchmark/run_eval.py
```

## Installation

```bash
pip install schemasplint
```

Requires Python 3.10+ and Pydantic v2+. No other dependencies.

## Quickstart

```python
from schemasplint import Guard
from pydantic import BaseModel

class Task(BaseModel):
    label: str
    priority: int

guard = Guard(schema=Task)
result = guard.validate(llm_output, auto_repair=True)

if result.success:
    print(result.parsed_data)
else:
    for error in result.errors:
        print(error.error_type, error.field, error.message)
```

## Core Concepts

**Validation** — Uses Pydantic under the hood to check schema shape: field presence, types, and structure.

**Error types** — Every failure is categorized: `MissingField`, `TypeMismatch`, `MalformedJSON`, `BusinessRuleViolation`.

**Deterministic repair** — Fixes markdown code fences, trailing commas, conversational wrapper text around JSON, and coerces numeric strings to numbers when the schema expects a number. Repair never guesses at ambiguous values (it won't turn `"high"` into a number) and never silently resolves a business-rule violation.

**Pluggable business rules** — Subclass `GuardrailRule` and implement `.check()` to enforce domain logic a schema alone can't express:

```python
from schemasplint import Guard, OverlapRule, RangeRule

guard = Guard(
    schema=Schedule,
    rules=[
        OverlapRule(items_field="tasks"),
        RangeRule(field="priority", min_value=1, max_value=5),
    ],
)
```

**Logging** — An optional `Logger` records every validation attempt to a local SQLite database (schema name, success/failure, error types, whether repair was used, duration in ms), with a `.get_summary()` method returning pass rate and average duration over time.

```python
from schemasplint import Guard, Logger

logger = Logger("schemasplint.db")
guard = Guard(schema=Task, logger=logger)
guard.validate(llm_output, auto_repair=True)

print(logger.get_summary())
```

## API Reference

### `Guard(schema, rules=None, logger=None)`
- `.validate(raw_output, auto_repair=False) -> ValidationResult`

### `ValidationResult`
- `success: bool`
- `errors: list[FieldError]`
- `raw_input: str`
- `parsed_data: BaseModel | None`
- `repaired: bool`
- `repair_changes: list[str]`

### `FieldError`
- `error_type: str`
- `field: str`
- `message: str`
- `provided_value: Any`

### `GuardrailRule` (base class)
- `.check(data) -> list[FieldError]`

### `OverlapRule(items_field, start_field="start_time", end_field="end_time")`
Checks a list of time-based items for overlapping ranges.

### `RangeRule(field, min_value=None, max_value=None)`
Checks a numeric field falls within bounds.

### `Logger(db_path="schemasplint.db")`
- `.log_attempt(...)`
- `.get_summary() -> dict`

## Links

- [PyPI](https://pypi.org/project/schemasplint/)
- [GitHub](https://github.com/azeemtechdev/schemasplint)

## License

MIT