import { Fragment } from "react";

const KEYWORDS = new Set([
  // python
  "from", "import", "class", "def", "return", "None", "True", "False", "if", "else", "for", "in", "not", "and", "or",
  // php / js
  "namespace", "use", "protected", "public", "function", "new", "const", "let", "async", "await", "this",
]);

type Token = { text: string; kind: "plain" | "string" | "comment" | "keyword" | "type" | "number" };

const PATTERN =
  /("""[\s\S]*?"""|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|#[^\n]*|\/\/[^\n]*|\b\d+\b|\b[A-Za-z_]\w*\b)/g;

/** A deliberately small highlighter: enough colour to read, no dependency. */
function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of code.matchAll(PATTERN)) {
    const index = match.index ?? 0;
    if (index > last) tokens.push({ text: code.slice(last, index), kind: "plain" });
    const text = match[0];
    let kind: Token["kind"] = "plain";
    if (text.startsWith('"') || text.startsWith("'")) kind = "string";
    else if (text.startsWith("#") || text.startsWith("//")) kind = "comment";
    else if (/^\d+$/.test(text)) kind = "number";
    else if (KEYWORDS.has(text)) kind = "keyword";
    else if (/^[A-Z]/.test(text)) kind = "type";
    tokens.push({ text, kind });
    last = index + text.length;
  }
  if (last < code.length) tokens.push({ text: code.slice(last), kind: "plain" });
  return tokens;
}

const COLORS: Record<Token["kind"], string> = {
  plain: "text-[#e5e5ea]",
  string: "text-[#ff9f6b]",
  comment: "text-[#7c7c85] italic",
  keyword: "text-[#ff7ab2]",
  type: "text-[#7ad7ff]",
  number: "text-[#d9c97c]",
};

export function CodePanel({ filename, code }: { filename: string; code: string }) {
  return (
    <figure className="overflow-hidden rounded-[18px] bg-[#1c1c1e] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
      <figcaption className="flex h-10 items-center gap-1.5 border-b border-white/[0.06] px-4">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-[12px] text-white/50">{filename}</span>
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-[#e5e5ea] text-[12.5px] leading-[1.7] sm:p-6 sm:text-[13.5px]">
        <code>
          {tokenize(code).map((t, i) =>
            t.kind === "plain" ? (
              <Fragment key={i}>{t.text}</Fragment>
            ) : (
              <span key={i} className={COLORS[t.kind]}>
                {t.text}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}
