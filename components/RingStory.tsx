"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const facts = [
  { value: "1 a 1", label: "pedras assentadas à mão" },
  { value: "100%", label: "com selo de contraste" },
  { value: "Veludo", label: "caixinha para presentear" },
];

// Hero de rolagem: a foto abre de uma moldura até a tela inteira enquanto o texto acompanha.
export function RingStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".rs-media", { clipPath: "inset(24% 30% 24% 30% round 36px)" });
        gsap.set([".rs-p", ".rs-fact"], { autoAlpha: 0, y: 30 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=160%", pin: true, scrub: 0.8, anticipatePin: 1 },
        });
        tl.to(".rs-media", { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 2 }, 0)
          .fromTo(".rs-img", { scale: 1.45 }, { scale: 1, duration: 2.4 }, 0)
          .fromTo(".rs-shade", { opacity: 0.25 }, { opacity: 1, duration: 2 }, 0)
          .fromTo(".rs-line", { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.25, ease: "power3.out" }, 0)
          .to(".rs-head", { y: "-14vh", scale: 0.86, duration: 1.2, ease: "power2.inOut" }, 1.4)
          .to([".rs-p", ".rs-fact"], { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" }, 1.9);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[100svh] min-h-[560px] overflow-hidden border-b border-gold/20 bg-ink">
      <div className="rs-media absolute inset-0">
        <Image
          src="/assets/products/ring-2.jpg"
          alt="Anéis de prata 925 com texturas trabalhadas e pedra azul, sobre superfície espelhada"
          fill
          sizes="100vw"
          className="rs-img object-cover"
        />
        <div className="rs-shade absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink/85" />
      </div>

      <div className="wrap relative z-10 flex h-full flex-col items-center justify-center pt-16 text-center">
        <div className="rs-head">
          <span className="eyebrow">O ritual de cada peça</span>
          <h2 className="mt-3 font-display text-[clamp(38px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="rs-line block">Cravejada à mão.</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] text-gold">
              <span className="rs-line block">Guardada com cuidado.</span>
            </span>
          </h2>
        </div>

        <p className="rs-p mx-auto mt-6 max-w-[48ch] text-[15px] text-cream/85 sm:text-base">
          Cada pedra é assentada uma a uma, com o selo de contraste conferido antes de qualquer peça sair do
          ateliê. Ao final, ela descansa na sua caixinha de veludo — pronta para presentear.
        </p>

        <dl className="mt-8 grid w-full max-w-2xl grid-cols-3 gap-3 sm:gap-6">
          {facts.map((f) => (
            <div key={f.label} className="rs-fact rounded-2xl border border-gold/25 bg-ink/50 px-3 py-4 backdrop-blur">
              <dt className="font-display text-xl font-bold text-gold sm:text-3xl">{f.value}</dt>
              <dd className="mt-1 text-[11px] leading-snug text-cream/75 sm:text-xs">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
