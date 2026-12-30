import Link from "next/link";

export const metadata = {
  title: "Tolu Babalola — Page not found",
};

const linkStyle =
  "inline-flex min-h-11 items-center underline underline-offset-3 hover:text-accent";

export default function NotFound() {
  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[13px] text-accent">404</span>
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-muted">
          Even my GitHub has gaps, but not this big. Let&apos;s get you
          somewhere real.
        </p>
      </div>

      <div
        aria-hidden="true"
        className="border-y border-line py-4 font-mono text-sm leading-[1.9]"
      >
        <div>
          <span className="text-accent">$</span> cd /wrok
        </div>
        <div className="text-[#e7a07a]">cd: no such page: /wrok</div>
        <div>
          <span className="text-accent">$</span> ls
        </div>
        <div className="text-muted">about/ work/ off-the-clock/</div>
        <div>
          <span className="text-accent">$</span>{" "}
          <span className="cursor-blink inline-block h-4 w-2 bg-accent align-[-3px]" />
        </div>
      </div>

      <div className="-mt-4 flex flex-wrap gap-x-6">
        <Link href="/" className={linkStyle}>
          Back home
        </Link>
        <Link href="/work" className={linkStyle}>
          See my work
        </Link>
      </div>
    </main>
  );
}
