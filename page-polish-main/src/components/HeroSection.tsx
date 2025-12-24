import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";

const HeroSection = () => {
  const benefits = [
    "Sem dietas restritivas",
    "Sem efeito sanfona",
    "Resultados em 21 dias",
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-rose-light to-peach" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="container relative z-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              🌸 Método exclusivo para mulheres
            </span>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Emagreça{" "}
              <span className="text-gradient">respeitando</span>
              <br />
              seu ciclo menstrual
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Descubra o método de emagrecimento que trabalha <strong>a favor</strong> do seu corpo feminino. 
              Chega de lutar contra a balança!
            </p>

            {/* Benefits list */}
            <ul className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              {benefits.map((benefit, index) => (
                <li 
                  key={index} 
                  className="flex items-center gap-2 text-foreground"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="cta" size="xl" className="group" asChild>
                <a href="https://pay.cakto.com.br/a6ttwq6_674757" target="_blank" rel="noopener noreferrer">
                  Quero começar agora
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <span className="line-through">R$97,00</span>
                <span className="text-2xl font-bold text-primary">R$19,90</span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-lg">🔒</span>
                <span>Compra segura</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">⚡</span>
                <span>Acesso imediato</span>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative flex justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Main visual card */}
              <div className="w-72 h-96 md:w-80 md:h-[28rem] bg-gradient-to-br from-primary to-accent rounded-3xl shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground p-8 text-center">
                  <div className="text-6xl mb-4">🌙</div>
                  <h3 className="font-display text-2xl font-bold mb-2">Método Ciclo</h3>
                  <p className="text-primary-foreground/90">Emagreça em sintonia com seu corpo</p>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-card p-4 rounded-2xl shadow-card animate-float">
                <span className="text-3xl">🔥</span>
                <p className="text-xs font-semibold text-foreground mt-1">-5kg em 21 dias</p>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-2xl shadow-card animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-3xl">💪</span>
                <p className="text-xs font-semibold text-foreground mt-1">+2.500 alunas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
