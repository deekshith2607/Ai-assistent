import React from "react";

const inlinePattern = /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*]+\*|_[^_]+_|\[[^\]]+\]\([^)]+\))/g;

function InlineText({ text }) {
  return text.split(inlinePattern).filter(Boolean).map((part, index) => {
    if ((part.startsWith("**") && part.endsWith("**")) || (part.startsWith("__") && part.endsWith("__"))) return <strong key={index} className="font-semibold">{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index} className="rounded bg-stone-100 px-1 py-0.5 font-mono text-[0.9em] dark:bg-white/10">{part.slice(1, -1)}</code>;
    if ((part.startsWith("*") && part.endsWith("*")) || (part.startsWith("_") && part.endsWith("_"))) return <em key={index}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="text-emerald-700 underline underline-offset-2 dark:text-emerald-300">{link[1]}</a>;
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

const isTableDivider = (line) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
const isBlockStart = (line) => /^(#{1,6}\s|```|\s*[-*+]\s|\s*\d+[.)]\s|\s*>|\s*([-*_]\s*){3,})/.test(line);
const cellsFor = (line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());

export default function MarkdownMessage({ content }) {
  const lines = (content || "").replace(/\r/g, "").split("\n");
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index += 1; continue; }

    if (line.trim().startsWith("```")) {
      const language = line.trim().slice(3).trim();
      index += 1;
      const code = [];
      while (index < lines.length && !lines[index].trim().startsWith("```")) code.push(lines[index++]);
      index += index < lines.length ? 1 : 0;
      blocks.push(<pre key={`code-${blocks.length}`} className="my-3 overflow-x-auto rounded-lg bg-stone-900 p-3 text-xs leading-5 text-stone-100"><code data-language={language || undefined}>{code.join("\n")}</code></pre>);
      continue;
    }

    if (index + 1 < lines.length && line.includes("|") && isTableDivider(lines[index + 1])) {
      const headers = cellsFor(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes("|") && lines[index].trim()) rows.push(cellsFor(lines[index++]));
      blocks.push(<div key={`table-${blocks.length}`} className="my-3 overflow-x-auto rounded-lg border border-stone-200 dark:border-white/10"><table className="w-full border-collapse text-left text-xs"><thead className="bg-stone-100 dark:bg-white/5"><tr>{headers.map((cell, cellIndex) => <th key={cellIndex} className="border-b border-stone-200 px-3 py-2 font-semibold dark:border-white/10"><InlineText text={cell} /></th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex} className="odd:bg-white even:bg-stone-50 dark:odd:bg-transparent dark:even:bg-white/[0.03]">{headers.map((_, cellIndex) => <td key={cellIndex} className="border-t border-stone-100 px-3 py-2 align-top dark:border-white/10"><InlineText text={row[cellIndex] || ""} /></td>)}</tr>)}</tbody></table></div>);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const Tag = `h${Math.min(heading[1].length, 4)}`;
      blocks.push(<Tag key={`heading-${blocks.length}`} className="mb-2 mt-4 font-semibold tracking-tight first:mt-0"> <InlineText text={heading[2]} /></Tag>);
      index += 1;
      continue;
    }
    if (/^\s*([-*_]\s*){3,}$/.test(line)) { blocks.push(<hr key={`hr-${blocks.length}`} className="my-4 border-stone-200 dark:border-white/10" />); index += 1; continue; }
    if (/^\s*>/.test(line)) {
      const quote = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) quote.push(lines[index++].replace(/^\s*>\s?/, ""));
      blocks.push(<blockquote key={`quote-${blocks.length}`} className="my-3 border-l-2 border-emerald-600 pl-3 text-stone-500 dark:text-stone-400">{quote.map((text, quoteIndex) => <p key={quoteIndex}><InlineText text={text} /></p>)}</blockquote>);
      continue;
    }
    if (/^\s*([-*+]\s|\d+[.)]\s)/.test(line)) {
      const ordered = /^\s*\d+[.)]\s/.test(line);
      const items = [];
      while (index < lines.length && /^\s*([-*+]\s|\d+[.)]\s)/.test(lines[index]) && /^\s*\d+[.)]\s/.test(lines[index]) === ordered) {
        const item = lines[index++].replace(/^\s*(?:[-*+]\s|\d+[.)]\s)/, "");
        items.push(item);
      }
      const List = ordered ? "ol" : "ul";
      blocks.push(<List key={`list-${blocks.length}`} className={`my-2 space-y-1 pl-5 ${ordered ? "list-decimal" : "list-disc"}`}>{items.map((item, itemIndex) => <li key={itemIndex}><InlineText text={item} /></li>)}</List>);
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index]) && !(lines[index].includes("|") && index + 1 < lines.length && isTableDivider(lines[index + 1]))) paragraph.push(lines[index++]);
    blocks.push(<p key={`paragraph-${blocks.length}`} className="my-2 leading-6 first:mt-0 last:mb-0">{paragraph.map((text, textIndex) => <React.Fragment key={textIndex}>{textIndex > 0 && <br />}<InlineText text={text} /></React.Fragment>)}</p>);
  }

  return <div className="break-words">{blocks}</div>;
}
