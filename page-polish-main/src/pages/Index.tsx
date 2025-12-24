import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Método Ciclo Menstrual | Emagreça Respeitando Seu Corpo</title>
        <meta
          name="description"
          content="Descubra o método de emagrecimento feminino que trabalha a favor do seu ciclo menstrual. Resultados reais sem passar fome, sem efeito sanfona. Acesso imediato por R$19,90."
        />
        <meta
          name="keywords"
          content="emagrecimento feminino, ciclo menstrual, dieta hormonal, perder peso, secar barriga"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://ciclosecabarriga.online" />
        <meta
          property="og:title"
          content="Método Ciclo Menstrual | Emagreça Respeitando Seu Corpo"
        />
        <meta
          property="og:description"
          content="Descubra o método de emagrecimento feminino que trabalha a favor do seu ciclo menstrual. Resultados reais sem passar fome."
        />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Método Ciclo Menstrual | Emagreça Respeitando Seu Corpo"
        />
        <meta
          name="twitter:description"
          content="Método de emagrecimento feminino baseado no ciclo menstrual. Resultados reais por R$19,90."
        />
      </Helmet>

      <main>
        <HeroSection />
        <BenefitsSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <FooterSection />
      </main>
    </>
  );
};

export default Index;
