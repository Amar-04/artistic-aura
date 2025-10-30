import Navigation from "@/components/Navigation";
import GalleryGrid from "@/components/GalleryGrid";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import blackwork1 from "@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png";
import blackwork2 from "@assets/generated_images/Blackwork_mandala_tattoo_art_9245f8fa.png";
import realism1 from "@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png";
import realism2 from "@assets/generated_images/Realistic_wolf_tattoo_design_516e3955.png";
import minimal1 from "@assets/generated_images/Minimal_line_art_tattoo_2f80728b.png";
import minimal2 from "@assets/generated_images/Minimal_geometric_shapes_tattoo_3ab18434.png";
import abstract1 from "@assets/generated_images/Abstract_watercolor_tattoo_style_f0323457.png";
import abstract2 from "@assets/generated_images/Abstract_geometric_composition_tattoo_ce648dc1.png";

export default function Tattoos() {
  const galleryItems = [
    { id: '1', image: blackwork1, category: 'Blackwork', alt: 'Traditional blackwork tattoo with bold lines' },
    { id: '2', image: blackwork2, category: 'Blackwork', alt: 'Intricate mandala blackwork design' },
    { id: '3', image: realism1, category: 'Realism', alt: 'Photorealistic portrait tattoo' },
    { id: '4', image: realism2, category: 'Realism', alt: 'Realistic wolf portrait with detailed fur' },
    { id: '5', image: minimal1, category: 'Minimal', alt: 'Delicate minimal line art tattoo' },
    { id: '6', image: minimal2, category: 'Minimal', alt: 'Simple geometric shapes tattoo' },
    { id: '7', image: abstract1, category: 'Abstract', alt: 'Abstract watercolor style tattoo' },
    { id: '8', image: abstract2, category: 'Abstract', alt: 'Abstract geometric composition' },
    { id: '9', image: blackwork1, category: 'Blackwork', alt: 'Bold blackwork sleeve design' },
    { id: '10', image: realism1, category: 'Realism', alt: 'Hyperrealistic face portrait' },
    { id: '11', image: minimal1, category: 'Minimal', alt: 'Minimalist continuous line drawing' },
    { id: '12', image: abstract1, category: 'Abstract', alt: 'Contemporary abstract ink art' },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight" 
              data-testid="text-page-title"
              style={{ animation: 'fadeInDown 0.8s ease-out backwards' }}
            >
              Our Portfolio
            </h1>
            <p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}
            >
              Explore our diverse collection of tattoo artistry across multiple styles and techniques
            </p>
          </div>
          <GalleryGrid items={galleryItems} />
          
          <div className="mt-20 text-center">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-4 tracking-tight" 
              data-testid="text-cta-title"
              style={{ animation: 'fadeInUp 0.8s ease-out backwards' }}
            >
              Love What You See?
            </h2>
            <p 
              className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}
            >
              Let's make your tattoo vision a reality. Book a consultation with our expert artists today.
            </p>
            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.4s backwards' }}
            >
              <Button size="lg" variant="default" className="transition-all duration-300" asChild data-testid="button-book-now-cta">
                <a href="/contact">Book Now</a>
              </Button>
              <Button size="lg" variant="outline" className="transition-all duration-300" asChild data-testid="button-meet-artists-cta">
                <a href="/artists">Meet Our Artists</a>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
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
    </div>
  );
}
