import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Para quem é o Método Ciclo?",
    answer: "O método é para todas as mulheres que menstruam e querem emagrecer de forma saudável, respeitando os hormônios femininos. Funciona para qualquer idade e independente de quanto peso você quer perder.",
  },
  {
    question: "Preciso fazer dieta restritiva?",
    answer: "Não! O método ensina você a comer os alimentos certos no momento certo do seu ciclo. Você vai comer de tudo, incluindo carboidratos e doces, nos momentos adequados.",
  },
  {
    question: "Em quanto tempo vejo resultados?",
    answer: "A maioria das alunas percebe mudanças já nas primeiras semanas. Em 21 dias (um ciclo completo), você já consegue ver resultados significativos na balança e no espelho.",
  },
  {
    question: "Funciona para quem tem SOP ou endometriose?",
    answer: "Sim! O método pode ajudar a regular os hormônios naturalmente. Porém, é importante manter o acompanhamento médico para casos específicos.",
  },
  {
    question: "Como recebo o material?",
    answer: "Após a confirmação do pagamento, você recebe imediatamente o acesso por e-mail. Todo o material é digital e pode ser acessado pelo celular ou computador.",
  },
  {
    question: "Tem garantia?",
    answer: "Sim! Você tem 7 dias de garantia incondicional. Se não gostar ou achar que não é pra você, devolvemos 100% do seu investimento, sem perguntas.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Dúvidas frequentes
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Perguntas <span className="text-gradient">frequentes</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary/30 data-[state=open]:shadow-card transition-all"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary py-6 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
