import Sections from "@/components/Sections";

export const metadata = {
  title: "Tolu Babalola — Work",
};

export default function Work() {
  return (
    <main className="flex flex-col gap-10">
      <h1 className="sr-only">Work</h1>
      <Sections page="WORK" />
    </main>
  );
}
