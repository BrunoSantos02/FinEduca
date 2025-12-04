import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import SolutionSection from "@/components/landing/SolutionSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import ValuePropositionSection from "@/components/landing/ValuePropositionSection";
import ArchitectureSection from "@/components/landing/ArchitectureSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import ChallengesSection from "@/components/landing/ChallengesSection";
import LearningsSection from "@/components/landing/LearningsSection";
import FutureSection from "@/components/landing/FutureSection";
import TeamSection from "@/components/landing/TeamSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>FinEduca - Plataforma de Educação Financeira Digital</title>
        <meta 
          name="description" 
          content="Aprenda a crescer com o dinheiro. Plataforma gamificada de educação financeira para crianças, jovens e adultos. Cursos, simuladores e certificados." 
        />
        <meta name="keywords" content="educação financeira, finanças pessoais, investimentos, gamificação, cursos online, crianças, jovens, adultos" />
        <link rel="canonical" href="https://fineduca.com.br" />
        
        {/* Open Graph */}
        <meta property="og:title" content="FinEduca - Aprenda a Crescer com o Dinheiro" />
        <meta property="og:description" content="Plataforma gamificada de educação financeira para todas as idades." />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:title" content="FinEduca - Educação Financeira Digital" />
        <meta name="twitter:description" content="Transforme seu potencial em consciência financeira." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <FeaturesSection />
          <HowItWorksSection />
          <ValuePropositionSection />
          <ArchitectureSection />
          <TestimonialsSection />
          <ChallengesSection />
          <LearningsSection />
          <FutureSection />
          <TeamSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
