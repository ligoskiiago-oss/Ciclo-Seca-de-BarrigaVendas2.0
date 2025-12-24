import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Clock, Shield, Zap } from "lucide-react";

const included = [
  "Guia completo do Método Ciclo",
  "Cardápios para as 4 fases",
  "Lista de compras pronta",
  "Receitas fáceis e deliciosas",
  "Planilha de acompanhamento",
  "Acesso vitalício",
  "Suporte via WhatsApp",
  "Atualizações gratuitas",
];

const PricingSection = () => {
  return (
    <section className="py-20 lg:py-28 gradient-soft">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Oferta especial
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Comece sua <span className="text-gradient">transformação</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Invista em você por menos do que custa um lanche no shopping
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="relative bg-card rounded-3xl border-2 border-primary shadow-glow overflow-hidden">
            {/* Badge */}
            <div className="absolute top-0 right-0 gradient-hero text-primary-foreground text-sm font-bold px-6 py-2 rounded-bl-2xl">
              -80% OFF
            </div>

            <div className="p-8 lg:p-10">
              {/* Price */}
              <div className="text-center mb-8">
                <p className="text-muted-foreground mb-2">
                  De <span className="line-through">R$97,00</span> por apenas:
                </p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-2xl font-medium text-foreground">R$</span>
                  <span className="text-6xl font-bold text-gradient">19</span>
                  <span className="text-2xl font-bold text-gradient">,90</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Pagamento único • Acesso vitalício
                </p>
              </div>

              {/* What's included */}
              <div className="mb-8">
                <h4 className="font-semibold text-foreground mb-4 text-center">
                  O que você recebe:
                </h4>
                <ul className="space-y-3">
                  {included.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full gradient-hero flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </div>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <Button variant="cta" size="xl" className="w-full group" asChild>
                <a href="https://pay.cakto.com.br/a6ttwq6_674757" target="_blank" rel="noopener noreferrer">
                  Quero emagrecer agora
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>

              {/* Trust badges */}
              <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  <span>Compra segura</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  <span>Acesso imediato</span>
                </div>
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-secondary p-6 text-center">
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">🛡️</span>
                </div>
                <div className="text-left">
                  <h5 className="font-semibold text-foreground">Garantia de 7 dias</h5>
                  <p className="text-sm text-muted-foreground">
                    Não gostou? Devolvemos 100% do seu dinheiro
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Urgency */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 text-destructive rounded-full text-sm font-medium">
              <Clock className="w-4 h-4" />
              <span>Oferta por tempo limitado</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
