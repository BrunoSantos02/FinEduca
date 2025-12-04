import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star, Users, Trophy } from "lucide-react";
import heroImage from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-hero-pattern">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl blob-animation" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl blob-animation" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl blob-animation" style={{ animationDelay: "4s" }} />

      <div className="container relative py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-light border border-primary/20 animate-slide-up">
              <Star className="h-4 w-4 text-accent fill-accent" />
              <span className="text-sm font-medium text-foreground">
                Plataforma #1 em Educação Financeira
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-slide-up delay-100">
              Aprenda a{" "}
              <span className="text-gradient">crescer</span>{" "}
              com o{" "}
              <span className="text-gradient">dinheiro</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 animate-slide-up delay-200">
              Transforme seu potencial em consciência financeira. Cursos interativos, 
              gamificação e trilhas de aprendizado para todas as idades.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up delay-300">
              <Button variant="hero" size="xl">
                Começar Grátis
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="xl" className="group">
                <Play className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Ver Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start animate-slide-up delay-400">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-primary to-emerald-glow flex items-center justify-center text-primary-foreground text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 text-accent fill-accent" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  <strong className="text-foreground">10.000+</strong> usuários ativos
                </span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-up delay-200">
            <div className="relative z-10">
              <img
                src={heroImage}
                alt="Pessoas aprendendo educação financeira juntas"
                className="w-full h-auto rounded-3xl shadow-card-hover"
              />
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute -left-4 top-1/4 bg-card rounded-2xl shadow-card p-4 animate-bounce-subtle border border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-light flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">50+</p>
                  <p className="text-xs text-muted-foreground">Escolas Parceiras</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-1/4 bg-card rounded-2xl shadow-card p-4 animate-bounce-subtle border border-border" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-light flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">95%</p>
                  <p className="text-xs text-muted-foreground">Taxa de Satisfação</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
