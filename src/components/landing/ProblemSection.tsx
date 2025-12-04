import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, TrendingDown, BookX, DollarSign } from "lucide-react";

const ProblemSection = () => {
  const problems = [
    {
      icon: BookX,
      title: "Falta de Educação na Infância",
      description: "Crianças crescem sem aprender sobre dinheiro, formando adultos despreparados financeiramente.",
      stat: "78%",
      statLabel: "dos brasileiros não receberam educação financeira na escola",
    },
    {
      icon: TrendingDown,
      title: "Endividamento Crescente",
      description: "Milhões de famílias enfrentam dívidas por falta de planejamento e conhecimento básico.",
      stat: "77M",
      statLabel: "de brasileiros estão inadimplentes",
    },
    {
      icon: DollarSign,
      title: "Falta de Poupança",
      description: "A maioria não consegue economizar ou investir para o futuro por não saber como começar.",
      stat: "62%",
      statLabel: "não conseguem guardar dinheiro mensalmente",
    },
  ];

  return (
    <section id="problema" className="py-20 lg:py-32 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 mb-6">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            <span className="text-sm font-medium text-destructive">O Problema</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            A falta de educação financeira{" "}
            <span className="text-destructive">impacta milhões</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            O Brasil enfrenta uma crise silenciosa: gerações inteiras crescendo sem 
            saber administrar dinheiro, investir ou planejar o futuro financeiro.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {problems.map((problem, index) => (
            <Card key={index} variant="elevated" className="group">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <problem.icon className="h-7 w-7 text-destructive" />
                </div>
                
                <h3 className="font-display text-xl font-bold mb-3">
                  {problem.title}
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  {problem.description}
                </p>
                
                <div className="pt-6 border-t border-border">
                  <p className="text-3xl font-bold text-destructive mb-1">
                    {problem.stat}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {problem.statLabel}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ODS Connection */}
        <Card variant="glass" className="max-w-4xl mx-auto">
          <CardContent className="p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex gap-4">
                <img
                  src="https://brasil.un.org/profiles/undg_country/themes/developer/developer_un_starter/images/SDG/pt-br/SDG-1.svg"
                  alt="ODS 1 - Erradicação da Pobreza"
                  className="w-20 h-20 rounded-xl shadow-md"
                />
                <img
                  src="https://brasil.un.org/profiles/undg_country/themes/developer/developer_un_starter/images/SDG/pt-br/SDG-4.svg"
                  alt="ODS 4 - Educação de Qualidade"
                  className="w-20 h-20 rounded-xl shadow-md"
                />
                <img
                  src="https://brasil.un.org/profiles/undg_country/themes/developer/developer_un_starter/images/SDG/pt-br/SDG-8.svg"
                  alt="ODS 8 - Trabalho Decente e Crescimento Econômico"
                  className="w-20 h-20 rounded-xl shadow-md"
                />
              </div>
              
              <div className="flex-1 text-center lg:text-left">
                <h3 className="font-display text-xl font-bold mb-3">
                  Alinhado aos Objetivos de Desenvolvimento Sustentável
                </h3>
                <p className="text-muted-foreground mb-4">
                  A FinEduca contribui diretamente para as ODS 1, 4 e 8 da ONU, promovendo 
                  educação de qualidade, erradicação da pobreza e crescimento econômico sustentável.
                </p>
                <a
                  href="https://brasil.un.org/pt-br/sdgs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline"
                >
                  Saiba mais sobre as ODS →
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ProblemSection;
