import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Geometric_sleeve_tattoo_hero_1e67cd42.png";

export default function HeroSection() {
  return (
    <section className="relative h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
          data-testid="text-hero-title"
          style={{ animation: 'heroFadeIn 1s ease-out backwards' }}
        >
          Ink Your Aura
        </h1>
        <p 
          className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto font-light"
          style={{ animation: 'heroFadeIn 1s ease-out 0.3s backwards' }}
        >
          Premium tattoo artistry where vision meets precision
        </p>
        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          style={{ animation: 'heroFadeIn 1s ease-out 0.6s backwards' }}
        >
          <Button
            size="lg"
            variant="default"
            className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 transition-all duration-300"
            asChild
            data-testid="button-book-session-hero"
          >
            <Link href="/contact">Book a Session</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/5 backdrop-blur-md border-white/30 text-white hover:bg-white/15 transition-all duration-300"
            asChild
            data-testid="button-view-gallery"
          >
            <Link href="/tattoos">View Gallery</Link>
          </Button>
        </div>
      </div>
      <style>{`
        @keyframes heroFadeIn {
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
