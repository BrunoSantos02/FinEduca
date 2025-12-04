import { Card, CardContent } from "@/components/ui/card";
import { 
  Monitor, 
  Server, 
  Database, 
  Cloud,
  Code2,
  Layers,
  Palette,
  Smartphone
} from "lucide-react";

const ArchitectureSection = () => {
  const architecture = [
    { icon: Monitor, label: "Frontend", tech: "React + TypeScript" },
    { icon: Server, label: "Backend", tech: "Node.js / Python" },
    { icon: Database, label: "Banco de Dados", tech: "PostgreSQL / MongoDB" },
    { icon: Cloud, label: "Cloud", tech: "AWS / Supabase" },
  ];

  const landingTech = [
    { icon: Code2, label: "HTML5 Semântico", description: "Estrutura com tags semânticas" },
    { icon: Palette, label: "CSS3 / Tailwind", description: "Flexbox, Grid, Animações" },
    { icon: Layers, label: "React + TypeScript", description: "Componentes reutilizáveis" },
    { icon: Smartphone, label: "Design Responsivo", description: "Mobile-first approach" },
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Conceptual Architecture */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Server className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Arquitetura Conceitual</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Tecnologias do{" "}
              <span className="text-gradient">Sistema Completo</span>
            </h2>

            <p className="text-muted-foreground">
              Visão técnica de como o sistema FinEduca seria construído em sua versão completa, 
              com frontend, backend e banco de dados integrados.
            </p>

            {/* Architecture Diagram */}
            <Card variant="glass">
              <CardContent className="p-8">
                <div className="flex flex-col gap-4">
                  {architecture.map((item, index) => (
                    <div key={index} className="relative">
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-display font-bold">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.tech}</p>
                        </div>
                      </div>
                      {index < architecture.length - 1 && (
                        <div className="absolute left-1/2 -bottom-4 w-0.5 h-4 bg-border" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Landing Page Tech */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <Code2 className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent-foreground">Tecnologias da Landing Page</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Construída com{" "}
              <span className="text-accent">boas práticas</span>
            </h2>

            <p className="text-muted-foreground">
              Esta landing page foi desenvolvida utilizando as melhores tecnologias 
              e práticas modernas de desenvolvimento web.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {landingTech.map((tech, index) => (
                <Card key={index} variant="feature" className="group">
                  <CardContent className="p-5">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <tech.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="font-display font-bold mb-1">{tech.label}</h3>
                    <p className="text-sm text-muted-foreground">{tech.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card variant="outline" className="border-dashed">
              <CardContent className="p-6">
                <h4 className="font-display font-bold mb-3">Ferramentas Utilizadas</h4>
                <div className="flex flex-wrap gap-2">
                  {["VS Code", "Git", "GitHub", "Vite", "Tailwind CSS", "shadcn/ui", "Lucide Icons"].map((tool) => (
                    <span key={tool} className="px-3 py-1 rounded-full bg-muted text-sm font-medium">
                      {tool}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
