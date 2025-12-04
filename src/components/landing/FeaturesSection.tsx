import { Card, CardContent } from "@/components/ui/card";
import { 
  GraduationCap, 
  Gamepad2, 
  LineChart, 
  Users, 
  Award, 
  Smartphone,
  Brain,
  PiggyBank
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Cursos Online",
      description: "Aulas interativas com vídeos, quizzes e exercícios práticos para todas as idades.",
      color: "primary",
      bgColor: "bg-emerald-light",
    },
    {
      icon: Gamepad2,
      title: "Jogos Educativos",
      description: "Simuladores e jogos que ensinam conceitos financeiros de forma divertida.",
      color: "secondary",
      bgColor: "bg-coral-light",
    },
    {
      icon: LineChart,
      title: "Trilhas de Aprendizado",
      description: "Caminhos personalizados do básico ao avançado, adaptados ao seu ritmo.",
      color: "accent",
      bgColor: "bg-gold-light",
    },
    {
      icon: Users,
      title: "Comunidade Ativa",
      description: "Conecte-se com outros alunos, participe de desafios e aprenda em grupo.",
      color: "primary",
      bgColor: "bg-emerald-light",
    },
    {
      icon: Award,
      title: "Certificados Digitais",
      description: "Receba certificados reconhecidos ao completar cursos e trilhas.",
      color: "secondary",
      bgColor: "bg-coral-light",
    },
    {
      icon: Smartphone,
      title: "Acesso Mobile",
      description: "Aprenda em qualquer lugar com nosso app responsivo e offline.",
      color: "accent",
      bgColor: "bg-gold-light",
    },
    {
      icon: Brain,
      title: "Conteúdo Especializado",
      description: "Material criado por educadores e especialistas em finanças.",
      color: "primary",
      bgColor: "bg-emerald-light",
    },
    {
      icon: PiggyBank,
      title: "Simulador de Poupança",
      description: "Planeje suas metas financeiras com ferramentas interativas.",
      color: "secondary",
      bgColor: "bg-coral-light",
    },
  ];

  return (
    <section id="funcionalidades" className="py-20 lg:py-32 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Gamepad2 className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Funcionalidades</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Tudo que você precisa para{" "}
            <span className="text-gradient">dominar suas finanças</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Uma plataforma completa com recursos pensados para tornar o aprendizado 
            financeiro acessível, engajante e eficaz.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              variant="feature"
              className="group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-7 w-7 text-${feature.color}`} />
                </div>
                
                <h3 className="font-display text-lg font-bold mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
