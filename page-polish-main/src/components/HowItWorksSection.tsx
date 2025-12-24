const phases = [
  {
    number: "01",
    name: "Fase Menstrual",
    days: "Dias 1-5",
    emoji: "🌑",
    description: "Momento de descanso e regeneração. Alimentos anti-inflamatórios e ricos em ferro.",
    color: "from-red-400 to-rose-500",
  },
  {
    number: "02",
    name: "Fase Folicular",
    days: "Dias 6-13",
    emoji: "🌓",
    description: "Energia em alta! Hora de intensificar treinos e aumentar proteínas.",
    color: "from-orange-400 to-amber-500",
  },
  {
    number: "03",
    name: "Fase Ovulatória",
    days: "Dias 14-17",
    emoji: "🌕",
    description: "Pico de energia. Aproveite para atividades mais intensas e alimentação leve.",
    color: "from-yellow-400 to-orange-400",
  },
  {
    number: "04",
    name: "Fase Lútea",
    days: "Dias 18-28",
    emoji: "🌗",
    description: "Prepare-se para a TPM com alimentos que controlam a compulsão.",
    color: "from-purple-400 to-pink-500",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 lg:py-28 gradient-soft">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Como funciona?
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            As 4 fases do seu <span className="text-gradient">ciclo</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada fase exige uma alimentação diferente. Aprenda a comer certo no momento certo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="bg-card rounded-3xl p-6 border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 h-full">
                {/* Phase number badge */}
                <div className={`absolute -top-3 left-6 px-3 py-1 rounded-full bg-gradient-to-r ${phase.color} text-white text-xs font-bold`}>
                  {phase.number}
                </div>

                <div className="text-4xl mb-4 mt-2">{phase.emoji}</div>
                
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {phase.name}
                </h3>
                
                <p className="text-sm text-primary font-medium mb-3">
                  {phase.days}
                </p>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {phase.description}
                </p>
              </div>

              {/* Connector line */}
              {index < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
