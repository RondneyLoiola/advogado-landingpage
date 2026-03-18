import { Scale, Facebook, Linkedin, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#1a2744] text-white pt-16 pb-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <Scale className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-display font-bold leading-tight text-white">
                  Lorem Ipsun
                </h2>
                <p className="text-sm font-medium text-white/60 tracking-widest uppercase text-[10px]">
                  Advogado
                </p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Defesa dos seus direitos com competência e dedicação. Confiança e rigor na resolução dos seus problemas legais.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold mb-6 text-white">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollTo("servicos")} className="text-white/70 hover:text-primary transition-colors text-sm">Serviços Jurídicos</button>
              </li>
              <li>
                <button onClick={() => scrollTo("sobre")} className="text-white/70 hover:text-primary transition-colors text-sm">Sobre o Advogado</button>
              </li>
              <li>
                <button onClick={() => scrollTo("contacto")} className="text-white/70 hover:text-primary transition-colors text-sm">Agendar Consulta</button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold mb-6 text-white">Contatos</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Rua do Exemplo, 123<br/>SP, São Paulo</span>
              </li>
              <li className="flex items-center gap-3 text-white/70 text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="hover:text-primary transition-colors">+55 99999-9999</span>
              </li>
              <li className="flex items-center gap-3 text-white/70 text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="hover:text-primary transition-colors">abcd@email.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Rondney Oliveira. Todos os direitos reservados.
          </p>
          <p className="text-white/50 text-sm text-center md:text-right">
            Desenvolvido com React e Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
