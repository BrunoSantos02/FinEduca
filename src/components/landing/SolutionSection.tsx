import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Sparkles, Target, Rocket, ArrowRight } from "lucide-react";

const SolutionSection = () => {
  return (
    <section id="solucao" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-light/50 to-transparent" />
      
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Lightbulb className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Nossa Solução</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
              Uma plataforma{" "}
              <span className="text-gradient">inovadora</span>{" "}
              de educação financeira
            </h2>

            <p className="text-lg text-muted-foreground">
              A FinEduca combina tecnologia, gamificação e metodologia comprovada para 
              transformar a forma como pessoas de todas as idades aprendem sobre finanças.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Sparkles,
                  title: "Aprendizado Interativo",
                  description: "Cursos práticos com simulações do mundo real",
                },
                {
                  icon: Target,
                  title: "Trilhas Personalizadas",
                  description: "Conteúdo adaptado para cada perfil e idade",
                },
                {
                  icon: Rocket,
                  title: "Gamificação Engajante",
                  description: "Conquistas, badges e recompensas motivadoras",
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <item.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-1">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg">
              Explorar a Plataforma
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Visual Cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <Card variant="feature" className="col-span-2">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-muted-foreground">Progresso da Trilha</span>
                    <span className="text-sm font-bold text-primary">75%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-3/4 gradient-hero rounded-full" />
                  </div>
                  <p className="mt-4 font-display font-semibold">Finanças Pessoais Básicas</p>
                  <p className="text-sm text-muted-foreground">12 de 16 módulos concluídos</p>
                </CardContent>
              </Card>

              <Card variant="feature">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gold-light flex items-center justify-center mb-4">
                    <span className="text-3xl">🏆</span>
                  </div>
                  <p className="font-display font-bold text-2xl">28</p>
                  <p className="text-sm text-muted-foreground">Conquistas</p>
                </CardContent>
              </Card>

              <Card variant="feature">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-coral-light flex items-center justify-center mb-4">
                    <span className="text-3xl">🔥</span>
                  </div>
                  <p className="font-display font-bold text-2xl">15 dias</p>
                  <p className="text-sm text-muted-foreground">Sequência</p>
                </CardContent>
              </Card>

              <Card variant="feature" className="col-span-2">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-light flex items-center justify-center">
                      <span className="text-2xl">💰</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-display font-semibold">Simulador de Investimentos</p>
                      <p className="text-sm text-muted-foreground">Aprenda investindo sem risco</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Jogar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
