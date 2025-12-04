import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Rocket, 
  Server, 
  Smartphone, 
  Users, 
  Globe, 
  Sparkles,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const FutureSection = () => {
  const roadmap = [
    {
      phase: "Fase 1",
      title: "Backend & Autenticação",
      description: "Implementar servidor com Node.js/Python, banco de dados e sistema de login.",
      icon: Server,
      status: "next",
    },
    {
      phase: "Fase 2",
      title: "App Mobile",
      description: "Desenvolver aplicativo nativo para iOS e Android com React Native.",
      icon: Smartphone,
      status: "planned",
    },
    {
      phase: "Fase 3",
      title: "Gamificação Avançada",
      description: "Sistema de níveis, conquistas, ranking e recompensas interativas.",
      icon: Sparkles,
      status: "planned",
    },
    {
      phase: "Fase 4",
      title: "Parcerias B2B",
      description: "Integração com escolas e empresas, white-label e API pública.",
      icon: Users,
      status: "planned",
    },
    {
      phase: "Fase 5",
      title: "Expansão Nacional",
      description: "Escalar a plataforma para atender milhões de brasileiros.",
      icon: Globe,
      status: "vision",
    },
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/30" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container relative">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Rocket className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Próximos Passos</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            O futuro da{" "}
            <span className="text-gradient">FinEduca</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Nossa visão de longo prazo para transformar a educação financeira no Brasil. 
            Cada fase nos aproxima do objetivo de formar uma geração financeiramente consciente.
          </p>
        </div>

        {/* Roadmap */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            <div className="space-y-6">
              {roadmap.map((item, index) => (
                <Card 
                  key={index} 
                  variant={item.status === "next" ? "gradient" : "feature"}
                  className={item.status === "next" ? "border-primary" : ""}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                        item.status === "next" 
                          ? "bg-primary text-primary-foreground" 
                          : item.status === "vision"
                          ? "bg-accent/20 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}>
                        <item.icon className="h-8 w-8" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`text-xs font-bold uppercase tracking-wider ${
                            item.status === "next" ? "text-primary" : "text-muted-foreground"
                          }`}>
                            {item.phase}
                          </span>
                          {item.status === "next" && (
                            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                              Próximo
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-bold mb-2">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {item.description}
                        </p>
                      </div>

                      {/* Status indicator */}
                      <div className="hidden sm:block">
                        {item.status === "next" ? (
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                            <ArrowRight className="h-4 w-4 text-primary-foreground" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Card variant="glass" className="inline-block">
            <CardContent className="p-8">
              <h3 className="font-display text-2xl font-bold mb-4">
                Quer fazer parte dessa jornada?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Cadastre-se para receber novidades e ser um dos primeiros a testar 
                as novas funcionalidades da FinEduca.
              </p>
              <Button variant="hero" size="lg">
                Quero Participar
                <ArrowRight className="h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FutureSection;
