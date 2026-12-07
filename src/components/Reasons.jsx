import Reveal from "./Reveal";
import SectionTitle from "./ui/SectionTitle";
import { motivos } from "../data/site";

export default function Reasons() {
  return (
    <section id="motivos" aria-labelledby="titulo-motivos" className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle id="titulo-motivos" eyebrow="Motivos" title="Te amo porque..." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {motivos.map((item, index) => (
            <Reveal
              as="li"
              key={item}
              delay={(index % 3) * 110}
              className={`group relative overflow-hidden rounded-[1.5rem] border border-wine/15 bg-paper-2/60 p-6 backdrop-blur transition duration-500 ease-suave hover:-translate-y-1 hover:border-wine/40 ${
                index === motivos.length - 1 && motivos.length % 3 === 2 ? "lg:col-span-1" : ""
              }`}
            >
              <span className="font-hand text-3xl text-rose">#{index + 1}</span>
              <span className="absolute right-5 top-5 text-wine/60 transition group-hover:rotate-45 group-hover:text-wine" aria-hidden="true">
                ✦
              </span>
              <p className="font-display mt-3 text-2xl leading-snug text-ink">{item}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
