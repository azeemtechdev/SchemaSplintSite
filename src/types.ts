export type PageId = 
  | 'home'
  | 'installation'
  | 'quickstart'
  | 'core-concepts'
  | 'api-reference'
  | 'examples';

export interface NavItem {
  id: PageId;
  title: string;
  category: string;
  badge?: string;
  description?: string;
}

export interface BenchmarkStat {
  label: string;
  value: string;
  description: string;
  highlight?: boolean;
}

export interface ErrorTypeDoc {
  name: 'MissingField' | 'TypeMismatch' | 'MalformedJSON' | 'BusinessRuleViolation';
  description: string;
  example: string;
}

export interface ExampleCase {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  rawInput: string;
  schemaCode: string;
  executionCode: string;
  resultSuccess: boolean;
  repaired: boolean;
  repairChanges?: string[];
  outputJson?: string;
  errors?: Array<{
    error_type: string;
    field: string;
    message: string;
    provided_value: string;
  }>;
}
