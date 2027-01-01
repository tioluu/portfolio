import { Section, Row } from "@/components/Section";
import { getSections } from "@/lib/content";

// Every section on a page, in the order set in /admin.
export default async function Sections({ page }) {
  const sections = await getSections(page);

  return sections
    .filter((section) => section.body || section.entries.length > 0)
    .map((section) => (
      <Section
        key={section.slug}
        title={section.title}
        showTitle={section.showTitle}
      >
        {section.body && (
          <p className="border-t border-line pt-3 pb-3 whitespace-pre-line text-muted last:pb-0">
            {section.body}
          </p>
        )}
        {section.entries.map((entry) => (
          <Row key={entry.id} label={entry.label}>
            <Entry entry={entry} />
          </Row>
        ))}
        {section.footnote && (
          <p className="border-t border-line pt-3 text-sm whitespace-pre-line text-faint">
            {section.footnote}
          </p>
        )}
      </Section>
    ));
}

function Entry({ entry }) {
  const { title, place, href, text, notes, stack } = entry;

  return (
    <>
      {title && (
        <h3 className="inline font-semibold">
          {href ? (
            <a href={href} className="hover:text-accent">
              {title} ↗
            </a>
          ) : (
            title
          )}
        </h3>
      )}
      {place && (
        <>
          {" "}
          <span className="text-muted">
            {title && "· "}
            {place}
          </span>
        </>
      )}
      {text && (
        <p className={title || place ? "mt-0.5 text-muted" : undefined}>{text}</p>
      )}
      {notes.length > 0 && (
        <ul className="mt-2 flex list-disc flex-col gap-1 pl-[18px] text-muted">
          {notes.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      )}
      {stack.map((line, index) => (
        <p
          key={index}
          className={`${index === 0 ? "mt-2" : "mt-0.5"} font-mono text-xs leading-relaxed text-faint`}
        >
          {line}
        </p>
      ))}
    </>
  );
}
