import React, { useState } from 'react';
import { Check, Copy, Terminal, Code2 } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: 'python' | 'bash' | 'json' | 'text';
  title?: string;
  showLineNumbers?: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'python',
  title,
  showLineNumbers = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightPython = (text: string) => {
    // Escaping HTML characters
    const escapeHtml = (str: string) =>
      str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const lines = text.trim().split('\n');

    return lines.map((line, idx) => {
      let highlighted = escapeHtml(line);

      // Comments
      if (highlighted.trim().startsWith('#')) {
        return (
          <div key={idx} className="table-row">
            {showLineNumbers && (
              <span className="table-cell text-right pr-4 select-none opacity-40 text-xs">
                {idx + 1}
              </span>
            )}
            <span className="table-cell text-signal-green-600 dark:text-signal-green-400 font-mono italic">
              {line}
            </span>
          </div>
        );
      }

      // Inline comments split
      const commentIdx = line.indexOf('#');
      let codePart = line;
      let commentPart = '';
      if (commentIdx !== -1 && !line.slice(0, commentIdx).includes('"') && !line.slice(0, commentIdx).includes("'")) {
        codePart = line.slice(0, commentIdx);
        commentPart = line.slice(commentIdx);
      }

      let formattedCode = escapeHtml(codePart);

      // Strings
      formattedCode = formattedCode.replace(
        /(["'])(?:(?=(\\?))\2[\s\S])*?\1/g,
        '<span class="text-copper-600 dark:text-copper-300">$&</span>'
      );

      // Keywords
      const keywords = [
        'from', 'import', 'class', 'def', 'if', 'else', 'elif', 'return',
        'is', 'not', 'in', 'and', 'or', 'True', 'False', 'None', 'raise', 'with', 'as', 'try', 'except'
      ];
      const keywordRegex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'g');
      formattedCode = formattedCode.replace(
        keywordRegex,
        '<span class="text-copper-600 dark:text-copper-400 font-semibold">$1</span>'
      );

      // Classes & Types
      const types = [
        'BaseModel', 'Guard', 'ValidationResult', 'FieldError', 'GuardrailRule',
        'OverlapRule', 'RangeRule', 'Logger', 'str', 'int', 'float', 'bool', 'list', 'dict', 'Optional', 'Any', 'List', 'Dict'
      ];
      const typeRegex = new RegExp(`\\b(${types.join('|')})\\b`, 'g');
      formattedCode = formattedCode.replace(
        typeRegex,
        '<span class="text-teal-600 dark:text-teal-300 font-medium">$1</span>'
      );

      // Functions / Methods
      formattedCode = formattedCode.replace(
        /\b([a-zA-Z_][a-zA-Z0-9_]*)(?=\()/g,
        '<span class="text-indigo-600 dark:text-indigo-300">$1</span>'
      );

      // Numbers
      formattedCode = formattedCode.replace(
        /\b(\d+)\b/g,
        '<span class="text-copper-600 dark:text-copper-300">$1</span>'
      );

      return (
        <div key={idx} className="table-row">
          {showLineNumbers && (
            <span className="table-cell text-right pr-4 select-none opacity-30 text-xs">
              {idx + 1}
            </span>
          )}
          <span
            className="table-cell font-mono"
            dangerouslySetInnerHTML={{
              __html:
                formattedCode +
                (commentPart
                  ? `<span class="text-signal-green-600 dark:text-signal-green-400 italic">${escapeHtml(
                      commentPart
                    )}</span>`
                  : ''),
            }}
          />
        </div>
      );
    });
  };

  const renderCode = () => {
    if (language === 'python') {
      return highlightPython(code);
    }

    const lines = code.trim().split('\n');
    return lines.map((line, idx) => (
      <div key={idx} className="table-row">
        {showLineNumbers && (
          <span className="table-cell text-right pr-4 select-none opacity-30 text-xs">
            {idx + 1}
          </span>
        )}
        <span className="table-cell font-mono text-ink-800 dark:text-ink-200">
          {line.startsWith('$') || line.startsWith('pip') ? (
            <span className="text-signal-green-600 dark:text-signal-green-400 font-semibold">{line}</span>
          ) : (
            line
          )}
        </span>
      </div>
    ));
  };

  return (
    <div className="my-5 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-900 text-ink-100 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-2.5 bg-ink-950/80 border-b border-ink-800/80 text-xs">
        <div className="flex items-center gap-2 font-mono text-ink-400">
          {language === 'bash' ? (
            <Terminal className="w-3.5 h-3.5 text-signal-green-400" />
          ) : (
            <Code2 className="w-3.5 h-3.5 text-copper-400" />
          )}
          <span>{title || language.toUpperCase()}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-ink-800 hover:bg-ink-700 text-ink-300 hover:text-white transition-colors cursor-pointer text-xs font-medium"
          title="Copy to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-signal-green-400" />
              <span className="text-signal-green-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 overflow-x-auto text-sm leading-relaxed font-mono">
        <div className="table w-full border-collapse">{renderCode()}</div>
      </div>
    </div>
  );
};
