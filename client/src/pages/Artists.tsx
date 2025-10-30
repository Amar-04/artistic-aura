import Navigation from "@/components/Navigation";
import ArtistCard from "@/components/ArtistCard";
import Footer from "@/components/Footer";
import { useInView } from "@/hooks/use-in-view";
import artist1 from "@assets/generated_images/Female_tattoo_artist_portrait_d8064f84.png";
import artist2 from "@assets/generated_images/Male_tattoo_artist_portrait_d2ffaddd.png";
import blackwork1 from "@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png";
import blackwork2 from "@assets/generated_images/Blackwork_mandala_tattoo_art_9245f8fa.png";
import realism1 from "@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png";
import realism2 from "@assets/generated_images/Realistic_wolf_tattoo_design_516e3955.png";

export default function Artists() {
  const heading = useInView({ threshold: 0.3 });
  const artist1View = useInView({ threshold: 0.2 });
  const artist2View = useInView({ threshold: 0.2 });

  const artists = [
    {
      name: "Sarah Chen",
      specialty: "Blackwork Specialist",
      bio: "With 8 years of experience, Sarah specializes in bold blackwork and intricate geometric designs that push creative boundaries.",
      image: artist1,
      portfolioImages: [blackwork1, blackwork2, realism1],
      viewRef: artist1View,
    },
    {
      name: "Marcus Rivera",
      specialty: "Realism Master",
      bio: "Marcus brings portraits to life with incredible detail and depth. His hyperrealistic approach has earned recognition worldwide.",
      image: artist2,
      portfolioImages: [realism1, realism2, blackwork1],
      viewRef: artist2View,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div ref={heading.ref} className="text-center mb-16">
            <h1 
              className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight transition-all duration-1000 ${
                heading.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
              }`}
              data-testid="text-page-title"
            >
              Meet Our Artists
            </h1>
            <p 
              className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
                heading.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Expert tattoo artists with diverse specialties and years of experience creating exceptional permanent art
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {artists.map((artist, index) => (
              <div
                key={artist.name}
                ref={artist.viewRef.ref}
                className={`transition-all duration-700 ${
                  artist.viewRef.isInView 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-8 scale-95'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <ArtistCard 
                  name={artist.name}
                  specialty={artist.specialty}
                  bio={artist.bio}
                  image={artist.image}
                  portfolioImages={artist.portfolioImages}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
