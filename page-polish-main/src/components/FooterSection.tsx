import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 gradient-soft">
      <div className="container">
        {/* Final CTA */}
        <div className="text-center mb-16 p-8 lg:p-12 bg-card rounded-3xl border border-border shadow-card">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Comece sua transformação <span className="text-gradient">hoje</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Não deixe para amanhã. Cada ciclo é uma nova oportunidade de emagrecer da forma certa.
          </p>
          <Button variant="cta" size="xl" className="group" asChild>
            <a href="https://pay.cakto.com.br/a6ttwq6_674757" target="_blank" rel="noopener noreferrer">
              Quero o Método Ciclo por R$19,90
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>

        {/* Footer info */}
        <div className="text-center text-sm text-muted-foreground space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="text-xl">🌸</span>
            <span className="font-display text-lg font-semibold text-foreground">Método Ciclo</span>
          </div>
          
          <p>
            Este produto não substitui acompanhamento médico ou nutricional.
            <br />
            Resultados podem variar de pessoa para pessoa.
          </p>
          
          <div className="flex items-center justify-center gap-6 pt-4">
            <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-primary transition-colors">Contato</a>
          </div>
          
          <p className="pt-4">
            © {new Date().getFullYear()} Método Ciclo. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
