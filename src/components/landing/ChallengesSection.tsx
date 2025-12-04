import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

const ChallengesSection = () => {
  const challenges = [
    {
      challenge: "Definir o escopo do projeto",
      description: "Com tantas funcionalidades possíveis, foi difícil priorizar o que implementar primeiro.",
      solution: "Focamos no MVP (Produto Mínimo Viável) e criamos um roadmap claro de funcionalidades.",
      learning: "Menos é mais. Começar pequeno e iterar é mais eficiente.",
    },
    {
      challenge: "Design responsivo complexo",
      description: "Garantir que a interface funcionasse bem em todos os dispositivos exigiu múltiplas iterações.",
      solution: "Adotamos a abordagem mobile-first e utilizamos Tailwind CSS com breakpoints bem definidos.",
      learning: "Planejar o design responsivo desde o início economiza muito tempo.",
    },
    {
      challenge: "Comunicação e alinhamento da equipe",
      description: "Coordenar as tarefas entre os membros e manter todos alinhados foi um desafio constante.",
      solution: "Implementamos reuniões semanais de sync e utilizamos ferramentas de gestão de projetos.",
      learning: "A comunicação clara é tão importante quanto as habilidades técnicas.",
    },
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <AlertCircle className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent-foreground">Desafios & Soluções</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Nossos desafios e{" "}
            <span className="text-gradient">como superamos</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Transparência sobre os obstáculos enfrentados durante o desenvolvimento 
            e as estratégias que utilizamos para superá-los.
          </p>
        </div>

        {/* Challenges */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {challenges.map((item, index) => (
            <Card key={index} variant="elevated" className="overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-3">
                  {/* Challenge */}
                  <div className="p-6 bg-destructive/5 border-b md:border-b-0 md:border-r border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      <span className="text-sm font-medium text-destructive">Desafio</span>
                    </div>
                    <h3 className="font-display font-bold mb-2">{item.challenge}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>

                  {/* Solution */}
                  <div className="p-6 border-b md:border-b-0 md:border-r border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-primary">Solução</span>
                    </div>
                    <p className="text-sm text-foreground">{item.solution}</p>
                  </div>

                  {/* Learning */}
                  <div className="p-6 bg-gold-light/30">
                    <div className="flex items-center gap-2 mb-3">
                      <Lightbulb className="h-5 w-5 text-accent" />
                      <span className="text-sm font-medium text-accent-foreground">Aprendizado</span>
                    </div>
                    <p className="text-sm text-foreground font-medium">{item.learning}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengesSection;
