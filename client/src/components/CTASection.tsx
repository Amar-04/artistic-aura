import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useInView } from "@/hooks/use-in-view";

export default function CTASection() {
  const section = useInView({ threshold: 0.3 });

  return (
    <section className="py-20 md:py-32 px-4 bg-background">
      <div ref={section.ref} className="max-w-4xl mx-auto text-center">
        <h2 
          className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight transition-all duration-1000 ${
            section.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          data-testid="text-cta-title"
        >
          Ready to Start Your Journey?
        </h2>
        <p 
          className={`text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
            section.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Transform your vision into art. Book a consultation with our expert artists and bring your idea to life.
        </p>
        <div 
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-300 ${
            section.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Button size="lg" variant="default" className="transition-all duration-300" asChild data-testid="button-book-consultation">
            <Link href="/contact">Book Consultation</Link>
          </Button>
          <Button size="lg" variant="outline" className="transition-all duration-300" asChild data-testid="button-view-portfolio">
            <Link href="/tattoos">View Portfolio</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
