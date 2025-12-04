import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  Building2, 
  GraduationCap, 
  Users, 
  Baby,
  Briefcase,
  Heart
} from "lucide-react";

const ValuePropositionSection = () => {
  const differentials = [
    "Acesso gratuito inicial (modelo freemium)",
    "Interface gamificada e intuitiva",
    "Conteúdo validado por especialistas",
    "Certificados digitais reconhecidos",
    "Suporte dedicado para usuários",
    "Atualizações constantes de conteúdo",
  ];

  const audiences = [
    {
      icon: Baby,
      title: "Crianças (8-12 anos)",
      description: "Jogos e histórias que ensinam conceitos básicos de forma lúdica.",
      color: "bg-coral-light",
    },
    {
      icon: GraduationCap,
      title: "Adolescentes (13-18 anos)",
      description: "Simuladores e desafios práticos para preparar para a vida adulta.",
      color: "bg-gold-light",
    },
    {
      icon: Briefcase,
      title: "Adultos (18-65 anos)",
      description: "Cursos completos sobre investimentos, planejamento e aposentadoria.",
      color: "bg-emerald-light",
    },
    {
      icon: Heart,
      title: "Famílias",
      description: "Trilhas conjuntas para pais e filhos aprenderem juntos.",
      color: "bg-coral-light",
    },
    {
      icon: Building2,
      title: "Empresas (B2B)",
      description: "Programas corporativos para educação financeira de colaboradores.",
      color: "bg-gold-light",
    },
    {
      icon: Users,
      title: "Escolas (B2B)",
      description: "Plataforma white-label para instituições de ensino.",
      color: "bg-emerald-light",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Value Proposition */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Proposta de Valor</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Por que escolher a{" "}
              <span className="text-gradient">FinEduca?</span>
            </h2>

            <p className="text-lg text-muted-foreground">
              "Transformar potenciais de qualquer idade em pessoas financeiramente conscientes."
            </p>

            <Card variant="glass">
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-bold mb-4">
                  Nossos Diferenciais
                </h3>
                <ul className="space-y-3">
                  {differentials.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg">
                Experimente Grátis
              </Button>
              <Button variant="outline" size="lg">
                Ver Planos Premium
              </Button>
            </div>
          </div>

          {/* Target Audiences */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
              <Users className="h-4 w-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Nosso Público</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Feito para{" "}
              <span className="text-secondary">todas as idades</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {audiences.map((audience, index) => (
                <Card key={index} variant="feature" className="group">
                  <CardContent className="p-5">
                    <div className={`w-12 h-12 rounded-xl ${audience.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <audience.icon className="h-6 w-6 text-foreground" />
                    </div>
                    <h3 className="font-display font-bold mb-2">
                      {audience.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {audience.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuePropositionSection;
