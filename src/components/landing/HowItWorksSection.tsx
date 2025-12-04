import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Route, Play, Trophy, ArrowRight } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      icon: UserPlus,
      title: "Crie sua Conta",
      description: "Cadastre-se gratuitamente em menos de 1 minuto. Sem cartão de crédito necessário.",
      color: "primary",
    },
    {
      number: "02",
      icon: Route,
      title: "Escolha sua Trilha",
      description: "Selecione uma trilha personalizada para seu perfil: criança, jovem ou adulto.",
      color: "secondary",
    },
    {
      number: "03",
      icon: Play,
      title: "Aprenda Jogando",
      description: "Assista aulas, complete desafios e jogue simuladores educativos.",
      color: "accent",
    },
    {
      number: "04",
      icon: Trophy,
      title: "Conquiste Badges",
      description: "Ganhe recompensas, certificados e suba no ranking da comunidade.",
      color: "primary",
    },
  ];

  return (
    <section id="como-funciona" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-hero-pattern opacity-50" />
      
      <div className="container relative">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Route className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent-foreground">Como Funciona</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comece sua jornada em{" "}
            <span className="text-gradient">4 passos simples</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Desenvolvemos um processo intuitivo para você começar a aprender 
            sobre finanças de forma prática e divertida.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => (
            <Card key={index} variant="feature" className="relative group">
              <CardContent className="p-6 pt-12">
                {/* Step Number */}
                <div className="absolute -top-4 left-6">
                  <span className="font-display text-5xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                    {step.number}
                  </span>
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-${step.color}/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className={`h-7 w-7 text-${step.color}`} />
                </div>
                
                <h3 className="font-display text-xl font-bold mb-3">
                  {step.title}
                </h3>
                
                <p className="text-muted-foreground">
                  {step.description}
                </p>

                {/* Connector line (except last) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="xl">
            Começar Agora - É Grátis!
            <ArrowRight className="h-5 w-5" />
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Sem compromisso. Cancele quando quiser.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
