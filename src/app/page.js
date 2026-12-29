import Link from "next/link";
import { Section, Row } from "@/components/Section";

const now = [
  { label: "Building", text: "VendorHub, a multi-vendor marketplace backend" },
  { label: "Writing", text: "My M.Sc. thesis" },
  { label: "Growing", text: "Always picking up a new tool" },
];

const path = [
  {
    label: "2021",
    title: "The false start",
    text: "Started a Python course on Udemy and didn't finish it.",
  },
  {
    label: "After 2023",
    title: "The first thing I finished",
    text: "A DevOps training. Then I helped out at Cloudnimi.",
  },
  {
    label: "Late 2024",
    title: "Catching the AI wave",
    text: "Got into AI training work to see how these tools are evaluated.",
  },
  {
    label: "Now",
    title: "Why this site exists",
    text: "Staying invisible guarantees nothing happens. So this is me trying.",
  },
];

const education = [
  {
    label: "Sep 2024 — now",
    title: "M.Sc. Computer Science",
    text: "Babcock University",
  },
  { label: "2023", title: "B.Sc. Computer Science", text: "FUNAAB" },
  {
    label: "Day one — now",
    title: "Life",
    text: "still enrolled, grades pending",
  },
];

export default function About() {
  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-2 text-[13px] text-muted">
          <span
            aria-hidden="true"
            className="size-[7px] rounded-full bg-accent"
          />
          Open to backend, DevOps and AI roles
        </span>
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
          Hi, I&apos;m Tolu. I build the parts of software you don&apos;t see.
        </h1>
        <p className="text-muted">
          Software developer. Backend services in Node.js, infrastructure on
          AWS, and AI training work.{" "}
          <Link
            href="/work"
            className="text-foreground underline underline-offset-3 hover:text-accent"
          >
            See my work
          </Link>
          .
        </p>
      </div>

      <Section title="Right now">
        {now.map((item) => (
          <Row key={item.label} label={item.label}>
            {item.text}
          </Row>
        ))}
      </Section>

      <Section title="How I got here">
        {path.map((item) => (
          <Row key={item.label} label={item.label}>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-0.5 text-muted">{item.text}</p>
          </Row>
        ))}
      </Section>

      <Section title="Where I learned">
        {education.map((item) => (
          <Row key={item.label} label={item.label}>
            <span className="font-semibold">{item.title}</span>{" "}
            <span className="text-muted">· {item.text}</span>
          </Row>
        ))}
      </Section>
    </main>
  );
}
