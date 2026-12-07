import { Building, Brush, Droplets, Hammer, Home, Palette, Truck, Wrench, Zap } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const ServicesSection = () => {
  const services = [
    {
      icon: Home,
      title: "Trockenbau",
      description: "Wände, Decken und Raumaufteilung sauber geplant und umgesetzt.",
    },
    {
      icon: Building,
      title: "Stuckarbeiten",
      description: "Dekorative Details für Decken, Wände und Fassaden.",
    },
    {
      icon: Palette,
      title: "Malerarbeiten",
      description: "Innen und außen mit ruhiger Vorbereitung und sauberem Abschluss.",
    },
    {
      icon: Brush,
      title: "Fliesenarbeiten",
      description: "Badezimmer, Küche und Bodenflächen fachgerecht verlegt.",
    },
    {
      icon: Hammer,
      title: "Fassadenarbeiten",
      description: "Sanierung, Ausbesserung und Gestaltung für einen starken Eindruck.",
    },
    {
      icon: Truck,
      title: "Transport & Entsorgung",
      description: "Material, Entsorgung und Aufräumarbeiten passend zum Projekt.",
    },
    {
      icon: Wrench,
      title: "Innenausbau",
      description: "Kompletter Ausbau mit Blick für Funktion und Oberfläche.",
    },
    {
      icon: Zap,
      title: "Elektroarbeiten",
      description: "Koordinierte Elektroarbeiten im Rahmen Ihrer Renovierung.",
    },
    {
      icon: Droplets,
      title: "Sanitärarbeiten",
      description: "Sanitäranschlüsse und Wasserarbeiten für Bad und Küche.",
    },
  ];

  return (
    <section id="leistungen" className="bg-[#ebe6da] px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-7 text-center md:mb-10">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-[#7d755f]">
              Unsere Leistungen
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-[#111111] md:whitespace-nowrap md:text-5xl lg:text-6xl">
              Alles, was Ihr Zuhause weiterbringt.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} className="h-full" delay={(index % 3) * 80}>
              <article className="group sm:min-h-[210px] rounded-[22px] border border-white/55 bg-white/54 p-4 sm:p-6 shadow-[0_12px_36px_rgba(58,52,38,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/75">
                <service.icon className="mb-3 h-8 w-8 sm:mb-8 sm:h-9 sm:w-9 text-[#1c1a16]" />
                <h3 className="mb-2 text-xl font-semibold text-[#171511]">{service.title}</h3>
                <p className="text-sm leading-relaxed text-[#676052]">{service.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
