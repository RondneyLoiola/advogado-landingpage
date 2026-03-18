import { useState, useEffect } from "react";
import { Scale, Menu, X } from "lucide-react";
import { Button } from "./Button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Scale className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold leading-tight text-foreground">
                Lorem Ipsum
              </h1>
              <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase text-[10px]">
                Advogado
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo("servicos")} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Serviços</button>
            <button onClick={() => scrollTo("sobre")} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Sobre</button>
            <button onClick={() => scrollTo("contacto")} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Contato</button>
            <span>
              <Button size="sm" className="font-semibold shadow-md px-4">
                Ligar Agora
              </Button>
            </span>
          </nav>

          <button 
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-4">
          <button onClick={() => scrollTo("servicos")} className="text-left text-lg font-medium p-2 text-foreground/80 hover:text-primary hover:bg-muted rounded-md transition-colors">Serviços</button>
          <button onClick={() => scrollTo("sobre")} className="text-left text-lg font-medium p-2 text-foreground/80 hover:text-primary hover:bg-muted rounded-md transition-colors">Sobre</button>
          <button onClick={() => scrollTo("contacto")} className="text-left text-lg font-medium p-2 text-foreground/80 hover:text-primary hover:bg-muted rounded-md transition-colors">Contacto</button>
          <span className="mt-2">
            <Button className="w-full font-semibold">
              Ligar Agora
            </Button>
          </span>
        </div>
      )}
    </header>
  );
}
