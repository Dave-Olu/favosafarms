import { Fragment, type ReactNode } from "react";

function safeHref(value: string) {
  const href = value.trim();
  if (/^(https?:\/\/|mailto:|#|\/(?!\/))/i.test(href)) return href;
  return null;
}

export function formatInlineText(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const tokenPattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let cursor = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = tokenPattern.exec(text)) !== null) {
    if (match.index > cursor) {
      parts.push(text.slice(cursor, match.index));
    }

    if (match[1] && match[2]) {
      const href = safeHref(match[2]);
      parts.push(
        href ? (
          <a
            href={href}
            key={`link-${index}`}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            target={href.startsWith("http") ? "_blank" : undefined}
          >
            {match[1]}
          </a>
        ) : (
          match[1]
        ),
      );
    } else if (match[3]) {
      parts.push(<strong key={`bold-${index}`}>{match[3]}</strong>);
    } else if (match[4]) {
      parts.push(<em key={`italic-${index}`}>{match[4]}</em>);
    }

    cursor = tokenPattern.lastIndex;
    index += 1;
  }

  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

export function formatTextBlocks(text: string): ReactNode[] {
  return text
    .split(/\n\s*\n/)
    .filter((block) => block.trim())
    .map((block, blockIndex) => {
      const lines = block.split("\n");
      if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
        return (
          <ul key={`list-${blockIndex}`}>
            {lines.map((line, lineIndex) => (
              <li key={`item-${lineIndex}`}>
                {formatInlineText(line.replace(/^\s*[-*]\s+/, ""))}
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={`paragraph-${blockIndex}`}>
          {lines.map((line, lineIndex) => (
            <Fragment key={`line-${lineIndex}`}>
              {formatInlineText(line)}
              {lineIndex < lines.length - 1 ? <br /> : null}
            </Fragment>
          ))}
        </p>
      );
    });
}
