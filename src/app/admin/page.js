import Link from "next/link";
import { Suspense } from "react";
import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { pages, texts } from "@/lib/sections";
import { SignInButton, SignOutButton } from "./AuthButton";
import { EntryForm, SectionForm, TextsForm, Tools } from "./Forms";

export const metadata = {
  title: "Tolu Babalola — Admin",
  robots: { index: false, follow: false },
};

const inOrder = [{ position: "asc" }, { createdAt: "asc" }];
const card = "rounded border border-[#3a3a3a]";
const summary = "min-h-11 cursor-pointer py-2.5 text-sm hover:text-accent";

export default function Admin({ searchParams }) {
  return (
    <Suspense fallback={<p className="py-2.5 text-muted">Loading…</p>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }) {
  const admin = await getAdmin();
  const { page: asked, error } = await searchParams;

  if (!admin) return <SignIn error={error} />;

  const current = Object.hasOwn(pages, asked ?? "") ? asked : "about";
  const { name, page, path } = pages[current];

  const [sections, rows] = await Promise.all([
    page
      ? prisma.section.findMany({
          where: { page },
          orderBy: inOrder,
          omit: { createdAt: true, updatedAt: true },
          include: {
            entries: {
              orderBy: inOrder,
              omit: { createdAt: true, updatedAt: true },
            },
          },
        })
      : [],
    prisma.text.findMany(),
  ]);
  const values = Object.fromEntries(rows.map((row) => [row.key, row.value]));

  return (
    <>
      <Menu current={current} path={path} />

      <main key={current} className="flex flex-col gap-10">
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
          {name}
        </h1>

        {texts[current] && (
          <section className="flex flex-col gap-4">
            <Heading
              title={page ? "Top of the page" : "Contact links"}
              hint={
                page
                  ? "What people read first."
                  : "Shown at the bottom of every page."
              }
            />
            <TextsForm page={current} values={values} />
          </section>
        )}

        {sections.map((section, index) => (
          <SectionEditor
            key={section.id}
            section={section}
            isFirst={index === 0}
            isLast={index === sections.length - 1}
          />
        ))}

        {page && (
          <section className="border-t border-line pt-8">
            {/* The key gives you an empty form again after adding. */}
            <details key={sections.length} className={card}>
              <summary className={`${summary} px-4 text-accent`}>
                New section
              </summary>
              <div className="px-4 pt-2 pb-4">
                <SectionForm page={current} />
              </div>
            </details>
          </section>
        )}
      </main>
    </>
  );
}

function SignIn({ error }) {
  return (
    <main className="flex flex-col items-start gap-5">
      <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
        Admin
      </h1>
      {error && (
        <p role="alert" className="text-[#e7a07a]">
          {error === "AccessDenied"
            ? "That GitHub account isn't allowed in."
            : "Sign-in didn't work. Please try again."}
        </p>
      )}
      <SignInButton />
      <Link href="/" className="text-sm text-faint hover:text-accent">
        Back to the site
      </Link>
    </main>
  );
}

function Menu({ current, path }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 border-b border-line pb-4 text-sm">
      <nav aria-label="Admin" className="flex flex-wrap items-center gap-x-5">
        <span className="py-2.5 font-mono text-[15px] font-medium">
          <span className="text-accent">&gt;_</span> admin
        </span>
        {Object.entries(pages).map(([key, item]) => (
          <Link
            key={key}
            href={`/admin?page=${key}`}
            aria-current={key === current ? "page" : undefined}
            className={`py-2.5 hover:text-accent ${
              key === current
                ? "underline decoration-accent underline-offset-8"
                : "text-faint"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-x-5">
        <Link href={path} className="py-2.5 text-faint hover:text-accent">
          View site
        </Link>
        <SignOutButton />
      </div>
    </header>
  );
}

function Heading({ title, hint }) {
  return (
    <div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-faint">{hint}</p>
    </div>
  );
}

function SectionEditor({ section, isFirst, isLast }) {
  const { entries } = section;
  const count = `${entries.length} ${entries.length === 1 ? "item" : "items"}`;
  const isEmpty = entries.length === 0 && !section.body;

  return (
    <section className="flex flex-col gap-4 border-t border-line pt-8">
      <div className="flex items-start justify-between gap-4">
        <Heading
          title={section.title}
          hint={
            !section.published
              ? "Hidden from the site"
              : isEmpty
                ? "Shows on the site once it has an item or some text"
                : count
          }
        />
        <Tools
          type="section"
          id={section.id}
          name={section.title}
          isFirst={isFirst}
          isLast={isLast}
          warning={
            entries.length > 0 ? ` Its ${count} will be removed too.` : ""
          }
        />
      </div>

      <details>
        <summary className={`${summary} text-muted`}>Section settings</summary>
        <div className="pt-2 pb-4">
          <SectionForm section={section} />
        </div>
      </details>

      {entries.map((entry, index) => {
        const name = entry.title ?? entry.label;

        return (
          <div key={entry.id} className={card}>
            <div className="flex items-center justify-between gap-3 px-4 pt-2">
              <span className="min-w-0 truncate font-medium">{name}</span>
              <Tools
                type="entry"
                id={entry.id}
                name={name}
                isFirst={index === 0}
                isLast={index === entries.length - 1}
              />
            </div>
            <details className="px-4 pb-1">
              <summary className={`${summary} text-muted`}>
                Edit
                <span className="text-faint">
                  {entry.title && ` · ${entry.label}`}
                  {!entry.published && " · hidden"}
                </span>
              </summary>
              <div className="pt-2 pb-3">
                <EntryForm entry={entry} />
              </div>
            </details>
          </div>
        );
      })}

      <details key={entries.length} className={card}>
        <summary className={`${summary} px-4 text-accent`}>
          Add to {section.title}
        </summary>
        <div className="px-4 pt-2 pb-4">
          <EntryForm sectionId={section.id} />
        </div>
      </details>
    </section>
  );
}
