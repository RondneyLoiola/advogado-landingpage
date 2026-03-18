import { motion } from "framer-motion";
import LawyerImg from './assets/lawyer.png'
import HeroBg from './assets/hero.png'

import { 
  Shield, Users, Scale, Briefcase, Building, 
  FileText, ShoppingCart, BookOpen, CheckCircle2,
  MapPin, Phone, Mail, ChevronRight, Loader2, ArrowRight
} from "lucide-react";
import { Navbar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { Button } from "./components/Button";

export default function LandingPage() {
  return (
    <>
      <div className="min-h-screen bg-background overflow-x-hidden">
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

function HeroSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center min-h-[90vh]">
      {/* Background with AI generated image mapped to our requirement */}
      <div className="absolute inset-0 z-0">
        <img 
          src={HeroBg} 
          alt="Abstract legal background" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-b from-white/40 via-white/80 to-white"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 shadow-sm border border-primary/20">
            <Scale className="w-4 h-4" />
            <span>Advocacia de Excelência em São Paulo</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.1] mb-6">
            Defesa dos seus direitos com <span className="text-primary italic">competência</span> e <span className="text-primary italic">dedicação</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Experiência, rigor e confiança na resolução dos seus problemas legais. 
            Representação jurídica personalizada focada em resultados.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={() => scrollTo('contacto')} className="w-full sm:w-auto">
              Agendar Consulta
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <span className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full bg-white">
                <Phone className="mr-2 w-5 h-5" />
                Ligar: +55 99999-9999
              </Button>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    { icon: Shield, title: "Direito Penal", desc: "Representação estratégica e defesa vigorosa em matérias criminais." },
    { icon: Users, title: "Lei Tutelar Educativa", desc: "Acompanhamento sensível em questões relativas a menores em conflito com a lei." },
    { icon: Scale, title: "Direito Civil", desc: "Litígios, contratos, responsabilidade civil e consultoria geral." },
    { icon: Briefcase, title: "Direito do Trabalho", desc: "Resolução de conflitos laborais, despedimentos e relações de trabalho." },
    { icon: Building, title: "Direito Comercial", desc: "Apoio a empresas, constituição de sociedades e contencioso empresarial." },
    { icon: FileText, title: "Direito Admin./Fiscal", desc: "Contencioso administrativo, infrações e defesa em matéria tributária." },
    { icon: ShoppingCart, title: "Direito do Consumo", desc: "Garantia dos direitos dos consumidores em contratos e litígios." },
    { icon: BookOpen, title: "Direito Geral", desc: "Aconselhamento jurídico preventivo e planeamento legal abrangente." },
  ];

  return (
    <section id="servicos" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Áreas de Prática</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-muted-foreground text-lg">
            Prestamos serviços jurídicos abrangentes com foco na excelência e na defesa intransigente dos interesses dos nossos clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white text-primary transition-colors duration-300">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const values = [
    "Confidencialidade Absoluta",
    "Profissionalismo e Ética",
    "Dedicação Exclusiva ao Cliente",
    "Anos de Experiência Comprovada"
  ];

  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Sobre o Advogado</h2>
            <div className="w-20 h-1.5 bg-primary rounded-full mb-8"></div>
            
            <h3 className="text-2xl font-semibold text-foreground mb-4">Lorem Ipsum</h3>
            <p className="text-lg text-primary font-medium mb-6">Membro da Ordem dos Advogados</p>
            
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed mb-8">
              <p>
                A advocacia é mais do que uma profissão; é um compromisso inabalável com a justiça e a verdade. No nosso escritório em São Paulo, proporcionamos uma abordagem próxima, transparente e altamente focada nas necessidades específicas de cada caso.
              </p>
              <p>
                Acreditamos que cada cliente merece uma atenção dedicada e uma estratégia desenhada à medida, garantindo a defesa intransigente dos seus direitos em todas as instâncias judiciais e extrajudiciais.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {values.map((value, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-3xl transform translate-x-4 translate-y-4 z-0"></div>
            <img 
              src={LawyerImg}
              alt="Advogado imagem"
              className="relative z-10 w-full rounded-3xl shadow-2xl object-cover aspect-3/4"
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
//   const [submitSuccess, setSubmitSuccess] = useState(false);
//   const [submitError, setSubmitError] = useState(null);

//   const onSubmit = async (data) => {
//     setSubmitSuccess(false);
//     setSubmitError(null);
//     try {
//       await mutateAsync({ data });
//       setSubmitSuccess(true);
//       reset();
//     } catch (error) {
//       setSubmitError(error?.message || "Ocorreu um erro ao enviar a mensagem. Por favor, tente novamente.");
//     }
//   };

  return (
    <section id="contacto" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Contate-nos</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-muted-foreground text-lg">
            Agende uma consulta para discutirmos o seu caso. Estamos disponíveis para o ouvir e aconselhar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-card rounded-3xl shadow-xl overflow-hidden border border-border/50">
          
          {/* Info Side */}
          <div className="bg-[#1a2744] text-white p-8 md:p-12 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-display font-bold mb-8 text-white">Informações de Contato</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1 text-white">Localização</h4>
                    <p className="text-white/70 leading-relaxed">
                      Rua do Exemplo, 123<br />
                      Sãp Paulo<br />
                      Brasil
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1 text-white">Telefone</h4>
                    <span className="text-white/70 hover:text-primary transition-colors">
                      +55 99999-9999
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1 text-white">Email</h4>
                    <span className="text-white/70 hover:text-primary transition-colors">
                      abcd@email.com
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-xl overflow-hidden h-64 shadow-lg border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d282.1701095781453!2d-46.700429007427594!3d-23.550619442692057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1spt-BR!2sbr!4v1773848999411!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-8 md:p-12 bg-white">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">Envie uma Mensagem</h3>
            
            {/* {submitSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <p className="text-green-800 font-medium">
                  Mensagem enviada com sucesso! Entraremos em contacto brevemente.
                </p>
              </div>
            )}

            {submitError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 font-medium">
                {submitError}
              </div>
            )} */}

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Nome Completo *</label>
                <input 
                  type="text" 
                  className={`w-full px-4 py-3 rounded-xl bg-background border-2 transition-all duration-200 outline-none`}
                  placeholder="O seu nome"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email *</label>
                  <input 
                    type="email" 
                    className={`w-full px-4 py-3 rounded-xl bg-background border-2 transition-all duration-200 outline-none`}
                    placeholder="o.seu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Telefone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 outline-none"
                    placeholder="+55 (99) 99999-9999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Assunto *</label>
                <select 
                  className={`w-full px-4 py-3 rounded-xl bg-background border-2 transition-all duration-200 outline-none`}
                >
                  <option value="">Selecione o assunto...</option>
                  <option value="Consulta Inicial">Consulta Inicial</option>
                  <option value="Direito Penal">Direito Penal</option>
                  <option value="Lei Tutelar Educativa">Lei Tutelar Educativa</option>
                  <option value="Direito Civil">Direito Civil</option>
                  <option value="Direito do Trabalho">Direito do Trabalho</option>
                  <option value="Direito Comercial">Direito Comercial</option>
                  <option value="Direito Administrativo/Fiscal">Direito Administrativo/Fiscal</option>
                  <option value="Direito do Consumo">Direito do Consumo</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Mensagem *</label>
                <textarea 
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl bg-background border-2 transition-all duration-200 outline-none resize-none`}
                  placeholder="Como o podemos ajudar?"
                ></textarea>
              </div>

              <Button type="submit" size="lg" className="w-full mt-2">
                  "Enviar Mensagem"
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
