"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import { buttonStyles } from "../Button";

const p = (f: string) => `/assets/products/${f}.jpg`;
// Cada coluna sobe ou desce sem parar; a lista é duplicada para o loop emendar.
const columns = [
  { dir: -1, speed: 40, imgs: ["earring-3", "ring-2", "necklace-1", "bracelet-1"] },
  { dir: 1, speed: 52, imgs: ["necklace-1", "earring-1", "bracelet-2", "earring-2"] },
  { dir: -1, speed: 46, imgs: ["earring-2", "bracelet-2", "earring-3", "ring-1"] },
  { dir: 1, speed: 58, imgs: ["bracelet-1", "earring-3", "ring-2", "necklace-1"] },
];

// Exemplo 3: colagem de peças em colunas que rolam, com o título no centro.
export function HeroCollage() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loops: gsap.core.Tween[] = [];
        gsap.utils.toArray<HTMLElement>(".c-col").forEach((el) => {
          const dir = Number(el.dataset.dir);
          const speed = Number(el.dataset.speed);
          loops.push(gsap.fromTo(el, { yPercent: dir < 0 ? 0 : -50 }, { yPercent: dir < 0 ? -50 : 0, duration: speed, ease: "none", repeat: -1 }));
        });
        // Fora da tela não há por que animar 32 imagens.
        const io = new IntersectionObserver(([e]) => loops.forEach((t) => (e.isIntersecting ? t.resume() : t.pause())));
        io.observe(root.current!);
        gsap.fromTo(".c-grid", { scale: 1.15, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6, ease: "power3.out" });
        gsap.fromTo(".c-line", { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.15, delay: 0.5 });
        gsap.fromTo(".c-in", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 1.1 });
        return () => io.disconnect();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink">
      <div className="c-grid absolute inset-x-[-6%] inset-y-0 grid -rotate-6 grid-cols-2 gap-3 motion-safe:invisible sm:grid-cols-4">
        {columns.map((col, ci) => (
          <div key={ci} className={`overflow-hidden ${ci > 1 ? "hidden sm:block" : ""}`}>
            <div data-dir={col.dir} data-speed={col.speed} className="c-col flex flex-col gap-3">
              {[...col.imgs, ...col.imgs].map((f, i) => (
                <div key={i} className="relative aspect-[3/4] shrink-0 overflow-hidden rounded-2xl border border-gold/15">
                  <Image src={p(f)} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(closest-side_at_50%_50%,rgba(16,13,9,0.95)_30%,rgba(16,13,9,0.55)_100%)]" />

      <div className="wrap relative z-10 flex h-full flex-col items-center justify-center text-center">
        <span className="c-in eyebrow motion-safe:invisible">Nova coleção · Prata 925</span>
        <h1 className="mt-4 font-display text-[clamp(48px,9.5vw,150px)] font-extrabold leading-[0.92] tracking-[-0.045em] drop-shadow-[0_6px_30px_rgba(0,0,0,0.7)]">
          <span className="block overflow-hidden pb-[0.08em]"><span className="c-line block">Peças que</span></span>
          <span className="block overflow-hidden pb-[0.08em]"><span className="c-line block text-gold">contam histórias.</span></span>
        </h1>
        <div className="c-in mt-8 flex flex-wrap justify-center gap-3.5 motion-safe:invisible">
          <a href="#lancamentos" className={buttonStyles.gold}>Ver lançamentos</a>
          <a href="#moissanite" className={buttonStyles.outline}>Peças com moissanite</a>
        </div>
      </div>
    </section>
  );
}
