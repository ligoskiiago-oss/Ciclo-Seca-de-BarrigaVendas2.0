import { Calendar, Moon, Sparkles, Heart, Zap, Shield } from "lucide-react";

const benefits = [
  {
    icon: Calendar,
    title: "Cardápio por Fase",
    description: "Alimentação adaptada para cada fase do seu ciclo menstrual",
  },
  {
    icon: Moon,
    title: "Respeita seu Corpo",
    description: "Sem forçar seu organismo contra seus hormônios naturais",
  },
  {
    icon: Sparkles,
    title: "Resultados Reais",
    description: "Perda de peso sustentável sem efeito sanfona",
  },
  {
    icon: Heart,
    title: "Sem Passar Fome",
    description: "Receitas deliciosas e satisfatórias para cada momento",
  },
  {
    icon: Zap,
    title: "Mais Energia",
    description: "Sinta-se disposta durante todo o mês",
  },
  {
    icon: Shield,
    title: "Método Seguro",
    description: "Baseado em estudos sobre o metabolismo feminino",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Por que funciona?
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            O segredo está no seu <span className="text-gradient">ciclo</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Seu corpo passa por 4 fases hormonais diferentes todo mês. 
            Comer certo em cada fase é a chave para emagrecer sem sofrimento.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
