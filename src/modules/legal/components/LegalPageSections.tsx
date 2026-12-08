import Link from "next/link";
import type {
  LegalParagraph,
  LegalSectionContent,
} from "../constants/legal-pages.const";

function ParagraphContent({ parts }: { parts: LegalParagraph }) {
  return parts.map((part, index) => {
    if (typeof part === "string") {
      return part;
    }

    if (part.href.startsWith("/")) {
      return (
        <Link key={`${part.href}-${index}`} href={part.href}>
          {part.label}
        </Link>
      );
    }

    return (
      <a key={`${part.href}-${index}`} href={part.href}>
        {part.label}
      </a>
    );
  });
}

export function LegalPageSections({
  sections,
}: {
  sections: readonly LegalSectionContent[];
}) {
  return sections.map(({ heading, paragraphs, items }) => (
    <section key={heading}>
      <h2>{heading}</h2>
      {paragraphs?.map((parts) => (
        <p
          key={`${heading}-${parts.map((part) => (typeof part === "string" ? part : part.label)).join("")}`}
        >
          <ParagraphContent parts={parts} />
        </p>
      ))}
      {items ? (
        <ul>
          {items.map((parts) => (
            <li
              key={`${heading}-${parts.map((part) => (typeof part === "string" ? part : part.label)).join("")}`}
            >
              <ParagraphContent parts={parts} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  ));
}
