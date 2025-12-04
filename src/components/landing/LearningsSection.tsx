import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Code, Users, Rocket, Heart, Target } from "lucide-react";

const LearningsSection = () => {
  const learnings = [
    {
      icon: Code,
      category: "Técnico",
      title: "Dominamos HTML5 Semântico e CSS3",
      description: "Aprendemos a usar tags semânticas, Flexbox, Grid, animações CSS e a criar layouts responsivos profissionais.",
      color: "bg-emerald-light",
    },
    {
      icon: Users,
      category: "Soft Skills",
      title: "Trabalho em equipe é essencial",
      description: "Dividir tarefas, comunicar bloqueios e celebrar conquistas juntos fez toda a diferença no resultado final.",
      color: "bg-coral-light",
    },
    {
      icon: Target,
      category: "Produto",
      title: "Pensar no usuário primeiro",
      description: "Entender o problema antes de criar a solução nos ajudou a construir algo que realmente faz sentido.",
      color: "bg-gold-light",
    },
    {
      icon: Rocket,
      category: "Processo",
      title: "Iterar é melhor que perfeccionismo",
      description: "Lançar versões funcionais e melhorar continuamente é mais eficiente que buscar a perfeição inicial.",
      color: "bg-emerald-light",
    },
    {
      icon: BookOpen,
      category: "Conteúdo",
      title: "Educação financeira transforma vidas",
      description: "Pesquisar sobre o tema nos fez perceber o impacto real que a educação financeira pode ter na sociedade.",
      color: "bg-coral-light",
    },
    {
      icon: Heart,
      category: "Pessoal",
      title: "Paixão pelo que fazemos",
      description: "Trabalhar em um projeto com propósito nos motivou e tornou o processo de aprendizado mais prazeroso.",
      color: "bg-gold-light",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <BookOpen className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Aprendizados</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            O que{" "}
            <span className="text-gradient">aprendemos</span>{" "}
            nessa jornada
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Reflexões da equipe sobre os conhecimentos técnicos e comportamentais 
            adquiridos durante o desenvolvimento deste projeto.
          </p>
        </div>

        {/* Learnings Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {learnings.map((learning, index) => (
            <Card key={index} variant="feature" className="group">
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-2xl ${learning.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <learning.icon className="h-7 w-7 text-foreground" />
                </div>

                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {learning.category}
                </span>
                
                <h3 className="font-display text-lg font-bold mt-2 mb-3">
                  {learning.title}
                </h3>
                
                <p className="text-muted-foreground text-sm">
                  {learning.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningsSection;
