import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

// Carrossel do topo: troca a cada 5 s, pausa ao interagir, aceita arrastar no celular.
export default function PhotoCarousel({ photos, onOpen }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const startX = useRef(null);
  const total = photos.length;
  const current = photos[index % total];

  useEffect(() => {
    if (index >= total) setIndex(0);
  }, [index, total]);

  useEffect(() => {
    if (total <= 1 || paused || reduce) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 5000);
    return () => clearInterval(timer);
  }, [total, paused, reduce]);

  const go = (delta) => setIndex((i) => (i + delta + total) % total);

  if (!current) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Nossas fotos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="polaroid relative mx-auto -rotate-2 transition-transform duration-700 ease-suave hover:rotate-0">
      <span
        className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 rotate-[3deg] rounded-sm bg-[#f3e3b8]/80 shadow-sm"
        aria-hidden="true"
      />
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-neutral-200"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) {
            setPaused(true);
            go(dx < 0 ? 1 : -1);
          }
        }}
        style={{ touchAction: "pan-y" }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={current.id}
            src={current.src}
            alt={`Nossa foto ${(index % total) + 1} de ${total}`}
            className="absolute inset-0 h-full w-full select-none object-cover"
            draggable={false}
            fetchpriority={index === 0 ? "high" : "auto"}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.2 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <button
          type="button"
          onClick={() => onOpen(index % total)}
          aria-label="Ver esta foto em tela cheia"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
        >
          <Expand size={17} />
        </button>
      </div>
      <p className="font-hand absolute inset-x-0 bottom-2.5 text-center text-2xl text-[#2a2440]">
        Eu te amo, Bebê ❤️
      </p>
      </div>

      {total > 1 && (
        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" aria-hidden={total > 8}>
            {total <= 8 ? (
              photos.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setIndex(i);
                  }}
                  aria-label={`Ir para a foto ${i + 1}`}
                  aria-current={i === index % total}
                  className="grid h-11 w-6 place-items-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${i === index % total ? "w-6 bg-wine" : "w-1.5 bg-wine/25"}`}
                  />
                </button>
              ))
            ) : (
              <span className="tabular text-sm text-ink-soft">
                {(index % total) + 1} / {total}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                go(-1);
              }}
              aria-label="Foto anterior"
              className="grid h-11 w-11 place-items-center rounded-full border border-wine/20 text-wine transition hover:bg-wine/[0.06]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                go(1);
              }}
              aria-label="Próxima foto"
              className="grid h-11 w-11 place-items-center rounded-full border border-wine/20 text-wine transition hover:bg-wine/[0.06]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
