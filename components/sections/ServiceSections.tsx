import { Check, Plus } from "lucide-react";
import type { Faq, Prestation, Situation } from "@/data/services";
import { steps } from "@/data/process";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PipePair } from "@/components/ui/PipePair";
import { Reveal } from "@/components/ui/Reveal";

const h2 = "text-[clamp(1.7rem,1.2rem+1.6vw,2.4rem)]";

/** Les situations dans lesquelles on fait appel à ce métier. */
export function Situations({ title, items }: { title: string; items: Situation[] }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal>
          <h2 className={`titre-second ${h2}`}>{title}</h2>
        </Reveal>
        <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 2) * 110 + Math.floor(i / 2) * 60} className="border-t-2 border-ink pt-4">
              <h3 className="text-md">{s.title}</h3>
              <p className="mt-2 text-ink-soft text-[1rem]">{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Chaque prestation avec son détail et une courte explication. */
export function PrestationsDetail({ name, items }: { name: string; items: Prestation[] }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal>
          <h2 className="title-second">Prestations de {name}</h2>
          <p className="mt-4 max-w-xl text-ink-soft">Ce que nous réalisons à Montpellier et alentours, pour les particuliers, les professionnels et les collectivités.</p>
        </Reveal>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {items.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 90 + Math.floor(i / 2) * 50} className="border-t border-line">
              <div className="-mx-3 rounded-md px-3 py-4 transition-colors duration-300 hover:bg-paper">
                <h4 className="text-md font-semibold">{p.title}</h4>
                {p.detail && <span className="block text-ink-soft text-[1rem]">{p.detail}</span>}
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Le déroulé d'une demande (une vraie séquence, donc numérotée) et ce qu'il est utile de préciser. */
export function ProcessAndTips({ tips }: { tips: string[] }) {
  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <PipePair reveal className="mb-8 max-w-[5rem]" />
            <h2 className={`${h2} text-white titre-second`}>Comment se passe une demande</h2>
          </Reveal>
          <ol className="mt-10">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 130} className="grid grid-cols-[2.75rem_1fr] gap-4 border-t border-white/20 py-6 first:border-white/60">
                <span aria-hidden="true" className="font-display text-3xl font-semibold leading-none text-hot">
                  {i + 1}
                </span>
                <div>
                  <h4 className="text-md text-white">{s.title}</h4>
                  <p className="mt-2 text-white/75 text-[1rem]">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={150} className="self-start rounded-lg border border-white/20 bg-white/[0.04] p-7 sm:p-8">
          <h3 className="text-xl text-white">Pour gagner du temps</h3>
          <p className="mt-2 text-white/75">Quand vous nous contactez, si possible, précisez :</p>
          <ul className="mt-5 space-y-3">
            {tips.map((t) => (
              <li key={t} className="flex gap-3 text-[0.97rem] text-white/90">
                <Check size={18} className="mt-1 shrink-0 text-hot text-[1rem]" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={site.phone.whatsapp} variant="secondary-light" external>
              Envoyer une photo sur WhatsApp
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Questions fréquentes : liste native (details), le contenu reste lisible par les moteurs de recherche. */
export function FaqSection({ items }: { items: Faq[] }) {
  return (
    <section className="py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal>
          <h2 className={h2}>Questions fréquentes</h2>
          <p className="mt-4 max-w-sm text-ink-soft">Une autre question ? Appelez-nous ou écrivez-nous, nous vous répondons.</p>
        </Reveal>
        <Reveal delay={120}>
          {items.map((f) => (
            <details key={f.q} className="faq group border-t border-line last:border-b">
              <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-md py-5 font-display text-lg font-semibold transition-colors hover:text-hot-deep">
                {f.q}
                <Plus size={20} aria-hidden="true" className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="faq-a max-w-[62ch] pb-6 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
