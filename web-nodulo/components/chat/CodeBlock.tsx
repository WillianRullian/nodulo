"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useAppTheme } from "@/context/ThemeContext";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = "text" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { theme } = useAppTheme();

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block my-5 overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-subtle">
      <div className="flex h-9 items-center justify-between border-b border-border-subtle bg-surface px-3.5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-fg-muted">
          {language}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-medium text-fg-secondary transition-colors duration-150 hover:bg-subtle hover:text-fg"
          aria-label={copied ? "Código copiado" : "Copiar código"}
        >
          {copied ? (
            <Check size={13} className="text-success" aria-hidden="true" />
          ) : (
            <Copy size={13} aria-hidden="true" />
          )}
          <span>{copied ? "Copiado" : "Copiar código"}</span>
        </button>
      </div>
      <SyntaxHighlighter
        language={language.toLowerCase()}
        style={theme === "dark" ? oneDark : oneLight}
        customStyle={{
          margin: 0,
          padding: "0.95rem 1.05rem",
          background: "transparent",
          fontSize: "0.82rem",
          lineHeight: 1.7,
        }}
        codeTagProps={{ style: { fontFamily: "var(--active-mono-font)" } }}
        wrapLongLines
      >
        {code.replace(/\n$/, "")}
      </SyntaxHighlighter>
    </div>
  );
}
