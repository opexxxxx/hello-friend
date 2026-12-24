import { Link } from "@tanstack/react-router";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="mb-4">
              <h3 className="text-3xl font-semibold tracking-[0.18em]">MARIO</h3>
              <p className="mt-1 text-xs tracking-[0.32em]">HANDWERKER</p>
            </div>
            <p className="text-primary-foreground/80">
              Ihr zuverlässiger Partner für Renovierung, Ausbau und Reparatur.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 pt-8 border-t border-primary-foreground/20">
            <Link
              to="/contact"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              Kontakt
            </Link>
            <Link
              to="/impressum"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              Datenschutz
            </Link>
          </div>

          <div className="text-center text-sm text-primary-foreground/60 mt-8">
            © {new Date().getFullYear()} Mario Handwerker. Alle Rechte vorbehalten.
            {" - "}
            <span>
              Webdesign:{" "}
              <a
                href="https://replace-it.eu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground hover:underline transition-colors"
              >
                AZ Digital
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
