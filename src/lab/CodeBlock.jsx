import { useState, useRef, useCallback } from 'react';
import './CodeBlock.css';

const CPP_KEYWORDS = new Set([
  'alignas', 'alignof', 'and', 'and_eq', 'asm', 'atomic_cancel', 'atomic_commit',
  'atomic_noexcept', 'auto', 'bitand', 'bitor', 'bool', 'break', 'case', 'catch',
  'char', 'char8_t', 'char16_t', 'char32_t', 'class', 'compl', 'concept', 'const',
  'consteval', 'constexpr', 'constinit', 'const_cast', 'continue', 'co_await',
  'co_return', 'co_yield', 'decltype', 'default', 'delete', 'do', 'double',
  'dynamic_cast', 'else', 'enum', 'explicit', 'export', 'extern', 'false', 'float',
  'for', 'friend', 'goto', 'if', 'inline', 'int', 'long', 'mutable', 'namespace',
  'new', 'noexcept', 'not', 'not_eq', 'nullptr', 'operator', 'or', 'or_eq', 'private',
  'protected', 'public', 'reflexpr', 'register', 'reinterpret_cast', 'requires',
  'return', 'short', 'signed', 'sizeof', 'static', 'static_assert', 'static_cast',
  'struct', 'switch', 'synchronized', 'template', 'this', 'thread_local', 'throw',
  'true', 'try', 'typedef', 'typeid', 'typename', 'union', 'unsigned', 'using',
  'virtual', 'void', 'volatile', 'wchar_t', 'while', 'xor', 'xor_eq',
  // Common library types
  'vector', 'string', 'map', 'unordered_map', 'set', 'unordered_set', 'array',
  'queue', 'stack', 'deque', 'list', 'forward_list', 'priority_queue', 'pair',
  'tuple', 'optional', 'variant', 'any', 'span', 'function', 'thread', 'mutex',
  'lock_guard', 'unique_lock', 'condition_variable', 'future', 'promise',
  'shared_ptr', 'unique_ptr', 'weak_ptr', 'make_shared', 'make_unique',
  'cout', 'cin', 'cerr', 'endl', 'cerr', 'clog',
]);

const CPP_TYPES = new Set([
  'void', 'bool', 'char', 'short', 'int', 'long', 'float', 'double',
  'size_t', 'ptrdiff_t', 'int8_t', 'int16_t', 'int32_t', 'int64_t',
  'uint8_t', 'uint16_t', 'uint32_t', 'uint64_t', 'auto',
]);

const CPP_LITERALS = new Set(['true', 'false', 'nullptr', 'NULL']);

function highlightCpp(code) {
  // Tokenize C++ code with regex
  const tokenRegex = /(\/\*[\s\S]*?\*\/|\/\/.*|"([^"\\]|\\.)*"|'([^'\\]|\\.)*'|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[ful]*\b|[a-zA-Z_]\w*|[+\-*/%=<>!&|^~?:;,.{}[\]()]+|\s+)/g;

  const tokens = [];
  let match;
  while ((match = tokenRegex.exec(code)) !== null) {
    tokens.push(match[0]);
  }

  return tokens.map((tok) => {
    if (tok.startsWith('//')) {
      return <span key={Math.random()} className="cpp-comment">{tok}</span>;
    }
    if (tok.startsWith('/*') && tok.endsWith('*/')) {
      return <span key={Math.random()} className="cpp-comment">{tok}</span>;
    }
    if (tok.startsWith('"') && tok.endsWith('"')) {
      return <span key={Math.random()} className="cpp-string">{tok}</span>;
    }
    if (tok.startsWith("'") && tok.endsWith("'")) {
      return <span key={Math.random()} className="cpp-char">{tok}</span>;
    }
    if (/^\d+/.test(tok)) {
      return <span key={Math.random()} className="cpp-number">{tok}</span>;
    }
    if (/^[a-zA-Z_]\w*$/.test(tok)) {
      if (CPP_KEYWORDS.has(tok)) {
        return <span key={Math.random()} className="cpp-keyword">{tok}</span>;
      }
      if (CPP_TYPES.has(tok)) {
        return <span key={Math.random()} className="cpp-type">{tok}</span>;
      }
      if (CPP_LITERALS.has(tok)) {
        return <span key={Math.random()} className="cpp-literal">{tok}</span>;
      }
      // Function-like: check if followed by '('
      return <span key={Math.random()} className="cpp-ident">{tok}</span>;
    }
    if (/^[+\-*/%=<>!&|^~?:;,.{}[\]()]+$/.test(tok)) {
      return <span key={Math.random()} className="cpp-operator">{tok}</span>;
    }
    return <span key={Math.random()}>{tok}</span>;
  });
}

export function CodeBlock({ code, language = 'cpp', showLineNumbers = true, copyLabel = 'Copy code' }) {
  const [copied, setCopied] = useState(false);
  const [lines] = useState(code.trim().split('\n'));
  const codeRef = useRef(code);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(codeRef.current);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = codeRef.current;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        <span className="code-lang-badge">{language.toUpperCase()}</span>
        <button
          type="button"
          className={`copy-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          aria-label={copyLabel}
        >
          {copied ? '✓ Copied!' : copyLabel}
        </button>
      </div>
      <pre className="code-pre">
        {showLineNumbers && (
          <div className="code-line-numbers" aria-hidden="true">
            {lines.map((_, idx) => (
              <span key={idx}>{idx + 1}</span>
            ))}
          </div>
        )}
        <code className={`code-code code-${language}`}>
          {language === 'cpp' ? highlightCpp(code) : code}
        </code>
      </pre>
    </div>
  );
}
