// Fills an empty database with the content the site launched with.
// It stops if there is already content, so it can't undo edits made in /admin.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import prismaClient from "@prisma/client";

const { PrismaClient } = prismaClient;

const sections = [
  {
    page: "ABOUT",
    slug: "now",
    title: "Right now",
    entries: [
      { label: "Building", text: "VendorHub, a multi-vendor marketplace backend" },
      { label: "Writing", text: "My M.Sc. thesis" },
      { label: "Growing", text: "Always picking up a new tool" },
    ],
  },
  {
    page: "ABOUT",
    slug: "path",
    title: "How I got here",
    entries: [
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
    ],
  },
  {
    page: "ABOUT",
    slug: "education",
    title: "Where I learned",
    entries: [
      {
        label: "Sep 2024 — now",
        title: "M.Sc. Computer Science",
        place: "Babcock University",
      },
      { label: "2023", title: "B.Sc. Computer Science", place: "FUNAAB" },
      {
        label: "Day one — now",
        title: "Life",
        place: "still enrolled, grades pending",
      },
    ],
  },
  {
    page: "WORK",
    slug: "projects",
    title: "Projects",
    footnote:
      "Also: Amala K, screens for an amala-ordering app, designed in Figma for a university group project.",
    entries: [
      {
        label: "In progress",
        title: "VendorHub",
        href: "https://github.com/tioluu/vendorhub",
        text: "Marketplace backend where every vendor gets a store on its own subdomain and customers shop as guests. Vendor side done; guest cart next.",
        notes: [
          "Ownership checks live in reusable Express middleware, so a vendor can only ever reach their own store and products.",
          "Products are archived, not deleted, and failed uploads clean up after themselves.",
          "Next: a privacy-first checkout with pickup points, pay on delivery, and only a phone number kept, encrypted and deleted after the order.",
        ],
        stack: [
          "API: Node.js · Express · Prisma · PostgreSQL · JWT",
          "Web app (in progress): Next.js · TypeScript · Tailwind",
        ],
      },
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
    ],
  },
  {
    page: "WORK",
    slug: "experience",
    title: "Experience",
    entries: [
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
    ],
  },
  {
    page: "WORK",
    slug: "toolbox",
    title: "Toolbox",
    body: "JavaScript, Node.js, Express, Prisma, PostgreSQL, AWS, Docker, Kubernetes, Terraform, Ansible, GitHub Actions, Python, Bash, Git.",
  },
  {
    page: "OFF_THE_CLOCK",
    slug: "interests",
    title: "Things I like",
    showTitle: false,
    entries: [
      {
        label: "On repeat",
        title: "Fuji to Travis Scott",
        text: "Fuji, hip-hop, Afrobeats, street music — I blend into anything. If you see me with Travis today and something completely different tomorrow, yes, it's the same guy.",
      },
      {
        label: "Football",
        title: "Manchester United",
        text: "I watch, I don't play. Supporting is enough cardio.",
      },
      {
        label: "Games",
        title: "The GTA 6 situation",
        text: "I bought GTA 6 and barely play it. My friends say I should sell the console and buy land. FC 27 was difficult, and I'm still stuck in Division 9. When I do play, it's Warzone Resurgence or finishing Far Cry 6. I get bored easily, so I only game when I'm bored, bored — otherwise it feels like there's something better I could be doing.",
      },
      {
        label: "Series",
        title: "Entourage & Prison Break",
        text: "Entourage hooked me from episode one. Prison Break got me through final year — my friends were on five-year courses and I was on four, so they weren't around. I watched it over and over.",
      },
      {
        label: "Gym",
        title: "Started in 2026",
        text: "I wanted to change how I look, so I started going. Still a work in progress, like everything else on this site.",
      },
      {
        label: "Learning",
        title: "French, slowly",
        text: "Just getting started. Bonjour is going well.",
      },
    ],
  },
];

const texts = {
  "about.status": "Open to backend, DevOps and AI roles",
  "about.headline": "Hi, I'm Tolu. I build the parts of software you don't see.",
  "about.intro":
    "Software developer. Backend services in Node.js, infrastructure on AWS, and AI training work.",
  "off.headline": "Quiet guy, loud playlist.",
  "off.intro":
    "I'm a chill person. I like to believe I'm an introvert — I keep to myself and have a few close friends rather than a lot. But my taste is all over the place.",
  "contact.github": "https://github.com/tioluu",
  "contact.linkedin": "https://www.linkedin.com/in/ipinnuoluwa",
  "contact.twitter": "https://x.com/tiolu_ip",
  "contact.email": "babalola.it@gmail.com",
};

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

try {
  const existing = (await prisma.section.count()) + (await prisma.text.count());

  if (existing > 0) {
    console.log("The database already has content, so nothing was changed.");
  } else {
    const nextPosition = {};

    await prisma.$transaction([
      ...sections.map(({ entries = [], ...section }) => {
        const position = nextPosition[section.page] ?? 0;
        nextPosition[section.page] = position + 1;

        return prisma.section.create({
          data: {
            ...section,
            position,
            entries: {
              create: entries.map((entry, index) => ({
                ...entry,
                position: index,
              })),
            },
          },
        });
      }),
      prisma.text.createMany({
        data: Object.entries(texts).map(([key, value]) => ({ key, value })),
      }),
    ]);
    console.log(
      `Added ${sections.length} sections and ${Object.keys(texts).length} texts.`,
    );
  }
} finally {
  await prisma.$disconnect();
}
