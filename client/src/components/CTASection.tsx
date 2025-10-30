import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CTASection() {
  return (
    <section className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight" 
          data-testid="text-cta-title"
          style={{ animation: 'fadeInUp 0.8s ease-out backwards' }}
        >
          Ready to Start Your Journey?
        </h2>
        <p 
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}
        >
          Transform your vision into art. Book a consultation with our expert artists and bring your idea to life.
        </p>
        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          style={{ animation: 'fadeInUp 0.8s ease-out 0.4s backwards' }}
        >
          <Button size="lg" variant="default" className="transition-all duration-300" asChild data-testid="button-book-consultation">
            <Link href="/contact">Book Consultation</Link>
          </Button>
          <Button size="lg" variant="outline" className="transition-all duration-300" asChild data-testid="button-view-portfolio">
            <Link href="/tattoos">View Portfolio</Link>
          </Button>
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
