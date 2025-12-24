import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    location: "São Paulo, SP",
    text: "Perdi 8kg em 2 meses sem passar fome! Finalmente entendi porque as dietas nunca funcionavam pra mim.",
    rating: 5,
    result: "-8kg",
  },
  {
    name: "Ana Costa",
    location: "Rio de Janeiro, RJ",
    text: "A TPM era meu maior problema. Com o método, consegui controlar a compulsão e ainda emagreci!",
    rating: 5,
    result: "-5kg",
  },
  {
    name: "Juliana Santos",
    location: "Belo Horizonte, MG",
    text: "Nunca me senti tão bem! Energia durante todo o mês e a barriga finalmente desinflou.",
    rating: 5,
    result: "-6kg",
  },
  {
    name: "Carla Oliveira",
    location: "Curitiba, PR",
    text: "Método simples e prático. Os cardápios são deliciosos e minha família também adora!",
    rating: 5,
    result: "-7kg",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Resultados reais
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            O que nossas alunas <span className="text-gradient">dizem</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mais de 2.500 mulheres já transformaram seus corpos com o Método Ciclo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-14 h-14 rounded-full gradient-hero flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                  {testimonial.name.charAt(0)}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                    <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold">
                      {testimonial.result}
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "2.500+", label: "Alunas satisfeitas" },
            { value: "98%", label: "Taxa de aprovação" },
            { value: "-5kg", label: "Média em 21 dias" },
            { value: "4.9/5", label: "Avaliação geral" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-secondary">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
