import { Row } from "@/components/Section";

export const metadata = {
  title: "Tolu Babalola — Off the clock",
};

const interests = [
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
];

export default function OffTheClock() {
  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
          Quiet guy, loud playlist.
        </h1>
        <p className="text-muted">
          I&apos;m a chill person. I like to believe I&apos;m an introvert — I
          keep to myself and have a few close friends rather than a lot. But my
          taste is all over the place.
        </p>
      </div>

      <section aria-label="Things I like">
        {interests.map((item) => (
          <Row key={item.label} label={item.label}>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-0.5 text-muted">{item.text}</p>
          </Row>
        ))}
      </section>
    </main>
  );
}
