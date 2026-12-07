import { ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import { musica } from "../data/site";

// Player oficial do Spotify: toca a música completa (ou uma prévia, sem login).
export default function MusicSection() {
  return (
    <section id="musica" aria-labelledby="titulo-musica" className="px-5 py-20 sm:px-6 sm:py-28">
      <Reveal className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div className="text-center md:text-left">
          <p className="eyebrow">Nossa música especial</p>
          <h2 id="titulo-musica" className="font-display mt-3 text-5xl font-light italic text-ink sm:text-6xl">
            {musica.titulo}
          </h2>
          <p className="mt-2 text-lg text-wine">{musica.artista}</p>
          <p className="mt-5 text-ink-soft">
            Toda vez que ela toca, eu lembro de você. Dá o play e escuta comigo.
          </p>
          <a
            href={`https://open.spotify.com/track/${musica.spotifyId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-wine/25 px-5 text-sm font-semibold text-wine transition hover:border-wine/50 hover:bg-wine/5"
          >
            Abrir no Spotify
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="photo-frame overflow-hidden rounded-[1.5rem] bg-paper-2">
          <iframe
            title={`${musica.titulo} — ${musica.artista} no Spotify`}
            src={`https://open.spotify.com/embed/track/${musica.spotifyId}?utm_source=generator&theme=0`}
            width="100%"
            height="352"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="block border-0"
          />
        </div>
      </Reveal>
    </section>
  );
}
