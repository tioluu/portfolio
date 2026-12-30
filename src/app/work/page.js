import { Section, Row } from "@/components/Section";

export const metadata = {
  title: "Tolu Babalola — Work",
};

const vendorHubNotes = [
  "Ownership checks live in reusable Express middleware, so a vendor can only ever reach their own store and products.",
  "Products are archived, not deleted, and failed uploads clean up after themselves.",
  "Next: a privacy-first checkout with pickup points, pay on delivery, and only a phone number kept, encrypted and deleted after the order.",
];

const otherProjects = [
  {
    label: "M.Sc. thesis",
    title: "Hospital records research",
    text: "A step-by-step path for Nigerian hospitals to move from paper files to connected digital records. It started with a long day at a hospital.",
  },
  {
    label: "Done",
    title: "Portfolio to AWS",
    href: "https://github.com/tioluu/andrewblog",
    text: "Moved a friend's portfolio onto its own EC2 instance. My first end-to-end migration.",
  },
];

const experience = [
  {
    label: "Dec 2024 — now",
    title: "AI Training",
    place: "Contract",
    text: "Prompt writing, model evaluation and rubric-based grading.",
  },
  {
    label: "2023 — 2025",
    title: "DevOps Intern",
    place: "Cloudnimi",
    text: "Hands-on with AWS, Docker, Kubernetes, Terraform, Ansible and GitHub Actions.",
  },
  {
    label: "Feb 2024",
    title: "DevOps Engineer",
    place: "Balanceé Tech Solution (Contract)",
    text: "CI/CD across development, UAT and production, deploying to Google App Engine.",
  },
];

export default function Work() {
  return (
    <main className="flex flex-col gap-10">
      <h1 className="sr-only">Work</h1>

      <Section title="Projects">
        <Row label="In progress">
          <h3 className="font-semibold">
            <a
              href="https://github.com/tioluu/vendorhub"
              className="hover:text-accent"
            >
              VendorHub ↗
            </a>
          </h3>
          <p className="mt-0.5 text-muted">
            Marketplace backend where every vendor gets a store on its own
            subdomain and customers shop as guests. Vendor side done; guest cart
            next.
          </p>
          <ul className="mt-2 flex list-disc flex-col gap-1 pl-[18px] text-muted">
            {vendorHubNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-xs leading-relaxed text-faint">
            API: Node.js · Express · Prisma · PostgreSQL · JWT
          </p>
          <p className="mt-0.5 font-mono text-xs leading-relaxed text-faint">
            Web app (in progress): Next.js · TypeScript · Tailwind
          </p>
        </Row>

        {otherProjects.map((item) => (
          <Row key={item.title} label={item.label}>
            <h3 className="font-semibold">
              {item.href ? (
                <a href={item.href} className="hover:text-accent">
                  {item.title} ↗
                </a>
              ) : (
                item.title
              )}
            </h3>
            <p className="mt-0.5 text-muted">{item.text}</p>
          </Row>
        ))}

        <p className="border-t border-line pt-3 text-sm text-faint">
          Also: Amala K, screens for an amala-ordering app, designed in Figma
          for a university group project.
        </p>
      </Section>

      <Section title="Experience">
        {experience.map((item) => (
          <Row key={item.title} label={item.label}>
            <h3 className="inline font-semibold">{item.title}</h3>{" "}
            <span className="text-muted">· {item.place}</span>
            <p className="mt-0.5 text-muted">{item.text}</p>
          </Row>
        ))}
      </Section>

      <Section title="Toolbox">
        <p className="border-t border-line pt-3 text-muted">
          JavaScript, Node.js, Express, Prisma, PostgreSQL, AWS, Docker,
          Kubernetes, Terraform, Ansible, GitHub Actions, Python, Bash, Git.
        </p>
      </Section>
    </main>
  );
}
