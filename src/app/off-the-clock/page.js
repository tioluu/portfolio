import Sections from "@/components/Sections";
import { getTexts } from "@/lib/content";

export const metadata = {
  title: "Tolu Babalola — Off the clock",
};

export default async function OffTheClock() {
  const texts = await getTexts();

  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
          {texts["off.headline"]}
        </h1>
        <p className="text-muted">{texts["off.intro"]}</p>
      </div>

      <Sections page="OFF_THE_CLOCK" />
    </main>
  );
}
