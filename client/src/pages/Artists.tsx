import Navigation from "@/components/Navigation";
import ArtistCard from "@/components/ArtistCard";
import Footer from "@/components/Footer";
import artist1 from "@assets/generated_images/Female_tattoo_artist_portrait_d8064f84.png";
import artist2 from "@assets/generated_images/Male_tattoo_artist_portrait_d2ffaddd.png";
import blackwork1 from "@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png";
import blackwork2 from "@assets/generated_images/Blackwork_mandala_tattoo_art_9245f8fa.png";
import realism1 from "@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png";
import realism2 from "@assets/generated_images/Realistic_wolf_tattoo_design_516e3955.png";

export default function Artists() {
  const artists = [
    {
      name: "Sarah Chen",
      specialty: "Blackwork Specialist",
      bio: "With 8 years of experience, Sarah specializes in bold blackwork and intricate geometric designs that push creative boundaries.",
      image: artist1,
      portfolioImages: [blackwork1, blackwork2, realism1],
    },
    {
      name: "Marcus Rivera",
      specialty: "Realism Master",
      bio: "Marcus brings portraits to life with incredible detail and depth. His hyperrealistic approach has earned recognition worldwide.",
      image: artist2,
      portfolioImages: [realism1, realism2, blackwork1],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight" 
              data-testid="text-page-title"
              style={{ animation: 'fadeInDown 0.8s ease-out backwards' }}
            >
              Meet Our Artists
            </h1>
            <p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}
            >
              Expert tattoo artists with diverse specialties and years of experience creating exceptional permanent art
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {artists.map((artist, index) => (
              <div
                key={artist.name}
                style={{
                  animation: `fadeInScale 0.7s ease-out ${0.4 + index * 0.2}s backwards`,
                }}
              >
                <ArtistCard {...artist} />
              </div>
            ))}
          </div>
        </div>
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
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fadeInScale {
            from {
              opacity: 0;
              transform: translateY(30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}</style>
      </main>
      <Footer />
    </div>
  );
}
