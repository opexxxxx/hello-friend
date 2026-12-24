import { useState } from "react";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import Footer from "@/components/Footer";

const links = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#vorteile", label: "Vorteile" },
  { href: "/#ablauf", label: "Ablauf" },
];

export default function PageLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="relative z-40 bg-[#e5e1d7] px-4 py-4 md:px-6">
        <div className="mx-auto max-w-7xl rounded-[28px] border border-white/55 bg-white/40 p-5 md:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" onClick={() => setOpen(false)} className="leading-none text-[#111111]">
              <span className="block text-3xl font-semibold tracking-[0.16em] md:text-4xl">MARIO</span>
              <span className="mt-1 block text-xs font-medium uppercase tracking-[0.32em]">Handwerker</span>
            </Link>
            <nav aria-label="Hauptnavigation" className="hidden items-center gap-8 rounded-full bg-white/35 px-7 py-3 text-sm font-medium text-[#37352f] lg:flex">
              {links.map(link => <a key={link.href} href={link.href} className="hover:text-black">{link.label}</a>)}
              <Link to="/contact" className="hover:text-black">Kontakt</Link>
            </nav>
            <Link to="/contact" className="hidden items-center rounded-full bg-white/70 px-5 py-3 text-sm font-medium text-[#111111] hover:bg-white lg:inline-flex">
              <Phone className="mr-2 h-4 w-4" /> Kontakt
            </Link>
            <button type="button" aria-label={open ? "Menü schließen" : "Menü öffnen"} aria-expanded={open} aria-controls="subpage-navigation" onClick={() => setOpen(!open)} className="rounded-full bg-white/70 p-3 text-[#111111] lg:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          {open && <nav id="subpage-navigation" aria-label="Mobile Navigation" className="mt-4 flex flex-col gap-3 border-t border-black/10 pt-4 text-sm font-medium text-[#37352f] lg:hidden">
            {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/60">{link.label}</a>)}
            <Link to="/contact" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/60">Kontakt</Link>
          </nav>}
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
