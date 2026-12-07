"use client";

import { useId, useRef } from "react";

export default function RichTextEditor({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  const id = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function insertFormatting(prefix: string, suffix = "") {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.slice(start, end);
    const content = selected || "text";
    const nextValue =
      value.slice(0, start) + prefix + content + suffix + value.slice(end);

    onChange(nextValue);
    textarea.focus();
    requestAnimationFrame(() => {
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + content.length,
      );
    });
  }

  return (
    <div className="cms-rich-text-editor">
      <label htmlFor={id}>{label}</label>
      <div aria-label={`${label} formatting`} className="cms-rich-text-toolbar" role="toolbar">
        <button onClick={() => insertFormatting("**", "**")} type="button">
          Bold
        </button>
        <button onClick={() => insertFormatting("*", "*")} type="button">
          Italic
        </button>
        <button onClick={() => insertFormatting("[", "](https://)")} type="button">
          Link
        </button>
        <button onClick={() => insertFormatting("- ")} type="button">
          Bullet
        </button>
      </div>
      <textarea
        id={id}
        onChange={(event) => onChange(event.target.value)}
        ref={textareaRef}
        rows={rows}
        value={value}
      />
      <span className="cms-field-hint">
        Supports bold, italic, links, and bullet lists.
      </span>
    </div>
  );
}
