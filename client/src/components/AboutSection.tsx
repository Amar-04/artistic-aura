import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import studioImage from "@assets/generated_images/Tattoo_studio_interior_photo_bf86f81e.png";

export default function AboutSection() {
  return (
    <section className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div 
            className="order-2 lg:order-1"
            style={{ animation: 'slideInLeft 0.8s ease-out backwards' }}
          >
            <img
              src={studioImage}
              alt="Artistic Aura tattoo studio interior with professional workspace"
              className="w-full h-auto rounded-lg transition-transform duration-500 hover:scale-105"
              data-testid="img-studio"
            />
          </div>
          <div 
            className="order-1 lg:order-2"
            style={{ animation: 'slideInRight 0.8s ease-out backwards' }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight" data-testid="text-about-title">
              Where Art Meets Skin
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                At Artistic Aura, we believe every tattoo tells a story. Our studio combines artistic excellence with meticulous attention to detail, creating permanent art that reflects your unique vision.
              </p>
              <p>
                With over a decade of experience and a team of specialized artists, we've built a reputation for transforming ideas into stunning reality. From intricate blackwork to photorealistic portraits, our diverse expertise ensures your vision comes to life.
              </p>
              <p>
                Step into our minimalist studio space where creativity flows and professionalism is paramount. We're not just creating tattoos—we're crafting experiences that last a lifetime.
              </p>
            </div>
            <Button size="lg" variant="default" className="mt-8 transition-all duration-300" asChild data-testid="button-meet-artists">
              <Link href="/artists">Meet Our Artists</Link>
            </Button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
