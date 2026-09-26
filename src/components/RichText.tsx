import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { Block } from "@/content/types";

// Matches [label](href), **bold**, or an email address.
const TOKEN =
  /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const [, label, url, bold, email] = m;
    if (label && url) {
      out.push(
        url.startsWith("/") ? (
          <Link key={i} href={url}>
            {label}
          </Link>
        ) : (
          <a key={i} href={url} rel="noopener noreferrer">
            {label}
          </a>
        ),
      );
    } else if (bold) {
      out.push(<strong key={i}>{bold}</strong>);
    } else if (email) {
      out.push(
        <a key={i} href={`mailto:${email}`} dir="ltr">
          {email}
        </a>,
      );
    }
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {"p" in b && (
            <p>
              <Inline text={b.p} />
            </p>
          )}
          {"ul" in b && (
            <ul>
              {b.ul.map((t, j) => (
                <li key={j}>
                  <Inline text={t} />
                </li>
              ))}
            </ul>
          )}
          {"ol" in b && (
            <ol>
              {b.ol.map((t, j) => (
                <li key={j}>
                  <Inline text={t} />
                </li>
              ))}
            </ol>
          )}
          {"note" in b && (
            <p className="note" role="note">
              <Inline text={b.note} />
            </p>
          )}
        </Fragment>
      ))}
    </>
  );
}
