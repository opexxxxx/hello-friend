import { Button } from "@/components/ui/button";
import { Menu, Phone, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

type HeaderProps = {
  isHome?: boolean;
};

const Header = ({ isHome = false }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between gap-3">
      <Link to="/" className="leading-none text-[#111111]">
        <span className="block text-3xl font-semibold tracking-[0.16em] md:text-5xl">MARIO</span>
        <span className="mt-1 block text-[0.62rem] font-medium uppercase tracking-[0.48em] text-[#32302a] md:text-sm">
          Handwerker
        </span>
      </Link>

      <nav className="hidden items-center gap-8 rounded-full bg-white/35 px-7 py-3 text-sm font-medium text-[#37352f] backdrop-blur lg:flex">
        <a href={isHome ? "#leistungen" : "/#leistungen"} className="transition hover:text-black">
          Leistungen
        </a>
        <a href={isHome ? "#vorteile" : "/#vorteile"} className="transition hover:text-black">
          Vorteile
        </a>
        <a href={isHome ? "#ablauf" : "/#ablauf"} className="transition hover:text-black">
          Ablauf
        </a>
        <Link to="/contact" className="transition hover:text-black">
          Kontakt
        </Link>
      </nav>

      <Link to="/contact" className="hidden sm:block">
        <Button className="rounded-full bg-white/70 px-5 text-[#111111] shadow-none hover:bg-white">
          <Phone className="mr-2 h-4 w-4" />
          Kontakt
        </Button>
      </Link>
      <button
        type="button"
        aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/75 text-[#111111] lg:hidden"
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="absolute left-0 right-0 top-full z-30 mt-3 flex flex-col gap-1 rounded-2xl bg-white/95 p-3 text-[#111111] shadow-xl lg:hidden"
        >
          <a
            href={isHome ? "#leistungen" : "/#leistungen"}
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-4 py-3 hover:bg-black/5"
          >
            Leistungen
          </a>
          <a
            href={isHome ? "#vorteile" : "/#vorteile"}
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-4 py-3 hover:bg-black/5"
          >
            Vorteile
          </a>
          <a
            href={isHome ? "#ablauf" : "/#ablauf"}
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-4 py-3 hover:bg-black/5"
          >
            Ablauf
          </a>
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-4 py-3 hover:bg-black/5"
          >
            Kontakt
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
