import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "Mãe de dois filhos",
      avatar: "MS",
      rating: 5,
      quote: "Meus filhos agora entendem o valor do dinheiro! A plataforma gamificada tornou o aprendizado divertido e eles pedem para estudar finanças.",
      color: "bg-coral-light",
    },
    {
      name: "Carlos Oliveira",
      role: "Professor de Matemática",
      avatar: "CO",
      rating: 5,
      quote: "Implementamos a FinEduca na escola e os resultados são impressionantes. Os alunos estão mais engajados e aplicam os conceitos na vida real.",
      color: "bg-emerald-light",
    },
    {
      name: "Ana Santos",
      role: "Analista Financeiro",
      avatar: "AS",
      rating: 5,
      quote: "Mesmo trabalhando com finanças, aprendi muito com os cursos avançados. A didática é excepcional e os simuladores são muito realistas.",
      color: "bg-gold-light",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <Quote className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Depoimentos</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            O que nossos usuários{" "}
            <span className="text-secondary">diriam</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Histórias conceituais de como a FinEduca transformaria a vida financeira 
            de pessoas e famílias brasileiras.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} variant="testimonial" className="group">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Quote className="h-5 w-5 text-primary" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <div className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center font-display font-bold text-foreground`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-display font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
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

export default TestimonialsSection;
