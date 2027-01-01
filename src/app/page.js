import Link from "next/link";
import Sections from "@/components/Sections";
import { getTexts } from "@/lib/content";

export default async function About() {
  const texts = await getTexts();

  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-2 text-[13px] text-muted">
          <span
            aria-hidden="true"
            className="size-[7px] rounded-full bg-accent"
          />
          {texts["about.status"]}
        </span>
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
          {texts["about.headline"]}
        </h1>
        <p className="text-muted">
          {texts["about.intro"]}{" "}
          <Link
            href="/work"
            className="text-foreground underline underline-offset-3 hover:text-accent"
          >
            See my work
          </Link>
          .
        </p>
      </div>

      <Sections page="ABOUT" />
    </main>
  );
}
