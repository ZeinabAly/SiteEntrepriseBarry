
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { homeSelection, categoryLabels } from "@/data/realisations";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/** Bande de photos avec navigation horizontale. */
export function GaleriePreview() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const updateProgress = () => {
    const element = stripRef.current;
    if (!element) return;

    const maxScroll = element.scrollWidth - element.clientWidth;
    setProgress(maxScroll > 0 ? element.scrollLeft / maxScroll : 0);
  };

  const scrollGallery = (direction: "left" | "right") => {
    const element = stripRef.current;
    if (!element) return;

    element.scrollBy({
      left: direction === "right" ? element.clientWidth * 0.75 : -element.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  return (
    <section className="overflow-hidden py-20 lg:py-28">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Sur le terrain</p>
            <h2 className="title-second mt-4 font-bold tracking-[-0.03em]">
              Quelques réalisations
            </h2>
            <p className="mt-4 max-w-xl text-ink-soft text-[1rem]">
              Des photos de nos interventions, prises sur le terrain. <br />
              <span className="font-semibold">Utilisez les flèches ou la main pour faire défiler les images</span>
            </p>
          </div>

          <div className="flex items-center gap-4">

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollGallery("left")}
                aria-label="Voir les réalisations précédentes"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => scrollGallery("right")}
                aria-label="Voir les réalisations suivantes"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <ButtonLink href="/realisations" variant="secondary">
              Voir toutes les réalisations
            </ButtonLink>
          </div>
        </Reveal>
      </Container>

      <div
        ref={stripRef}
        onScroll={updateProgress}
        className="strip mt-12 mx-5 overflow-x-auto px-5 cursor-grab active:cursor-grabbing sm:mx-8"
      >
        <ul className="slide-on-view flex w-max gap-5 lg:pl-[max(2rem,calc((100vw-1180px)/2))]">
          {homeSelection.map((p, i) => (
            <li
              key={p.src}
              className={`group relative w-[16rem] shrink-0 sm:w-[19rem] ${
                i % 2 ? "lg:mt-16" : ""
              }`}
            >
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-line">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="304px"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 motion-reduce:transition-none"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
                    {categoryLabels[p.category]}
                  </span>
                </div>

                <figcaption className="mt-3 text-sm leading-snug text-ink-soft">
                  {p.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <Container>
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-xs text-ink-soft">
            Faites défiler pour découvrir nos réalisations
          </p>

          <div
            className="h-1 w-24 overflow-hidden rounded-full bg-line sm:w-36"
            role="progressbar"
            aria-label="Progression dans la galerie"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
          >
            <div
              className="h-full rounded-full bg-ink transition-[width] duration-150"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
