"use client";

import { useCart } from "@/lib/cart";
import { WHATSAPP_LINK } from "@/lib/format";
import DockNav, { type DockTab } from "./DockNav";

const img = (f: string) => `/assets/products/${f}.jpg`;

const tabs: DockTab[] = [
  {
    label: "Peças",
    panel: {
      type: "split",
      items: [
        { title: "Anéis", desc: "Solitários, aparadores e trios", href: "#categorias", img: img("ring-1") },
        { title: "Brincos", desc: "Argolas, ear cuffs e pingentes", href: "#categorias", img: img("earring-3") },
        { title: "Colares", desc: "Pontos de luz e chokers", href: "#categorias", img: img("necklace-1") },
        { title: "Pulseiras", desc: "Elo cubano e riviera", href: "#categorias", img: img("bracelet-2") },
      ],
    },
  },
  {
    label: "Moissanite",
    panel: {
      type: "cards",
      items: [
        { title: "Solitário", desc: "Brilho acima do diamante", href: "#moissanite", img: img("ring-2") },
        { title: "Ear cuff", desc: "Contraste registrado", href: "#moissanite", img: img("earring-2") },
        { title: "Conjuntos", desc: "Colar + brinco", href: "#moissanite", img: img("necklace-1") },
      ],
    },
  },
  { label: "Lançamentos", href: "#lancamentos" },
  { label: "Outlet", href: "#outlet" },
];

export function Header() {
  const { totalQty, open } = useCart();

  return (
    <DockNav
      brand={{ label: "DIO", href: "#" }}
      tabs={tabs}
      cta={{ label: "WhatsApp", href: WHATSAPP_LINK, external: true }}
      extra={
        <button type="button" className="dk-extra" onClick={open} aria-label={`Sacola, ${totalQty} itens`}>
          Sacola<span>{totalQty}</span>
        </button>
      }
    />
  );
}
