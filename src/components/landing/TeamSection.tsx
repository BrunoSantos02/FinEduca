import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Github, Mail, Users } from "lucide-react";

const TeamSection = () => {
  const team = [
    {
      name: "Bruno",
      role: "Product Owner",
      description: "Responsável pela visão do produto e priorização das funcionalidades.",
      avatar: "B",
      color: "bg-emerald-light",
    },
    {
      name: "Miguel",
      role: "Tech Lead",
      description: "Liderança técnica e arquitetura do sistema.",
      avatar: "M",
      color: "bg-coral-light",
    },
    {
      name: "Levi",
      role: "Designer UX/UI",
      description: "Design da interface e experiência do usuário.",
      avatar: "L",
      color: "bg-gold-light",
    },
    {
      name: "Gustavo",
      role: "Desenvolvedor Frontend",
      description: "Implementação do frontend e componentes interativos.",
      avatar: "G",
      color: "bg-emerald-light",
    },
  ];

  return (
    <section id="equipe" className="py-20 lg:py-32 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <Users className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Nossa Equipe</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Quem está por trás da{" "}
            <span className="text-secondary">FinEduca</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Uma equipe dedicada e apaixonada por transformar a educação financeira 
            no Brasil através da tecnologia.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card key={index} variant="feature" className="group text-center">
              <CardContent className="p-8">
                {/* Avatar */}
                <div className={`w-24 h-24 mx-auto rounded-3xl ${member.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-card`}>
                  <span className="font-display text-4xl font-bold text-foreground">
                    {member.avatar}
                  </span>
                </div>

                {/* Info */}
                <h3 className="font-display text-xl font-bold mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-3">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm mb-6">
                  {member.description}
                </p>

                {/* Social Links */}
                <div className="flex justify-center gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={`LinkedIn de ${member.name}`}
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={`GitHub de ${member.name}`}
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={`Email de ${member.name}`}
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
