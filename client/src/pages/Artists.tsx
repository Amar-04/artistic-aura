import Navigation from "@/components/Navigation";
import ArtistCard from "@/components/ArtistCard";
import Footer from "@/components/Footer";
import artist1 from "@assets/generated_images/Female_tattoo_artist_portrait_d8064f84.png";
import artist2 from "@assets/generated_images/Male_tattoo_artist_portrait_d2ffaddd.png";
import artist3 from "@assets/generated_images/Alternative_artist_portrait_photo_533242f2.png";
import artist4 from "@assets/generated_images/Fourth_tattoo_artist_portrait_991e48a2.png";
import blackwork1 from "@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png";
import blackwork2 from "@assets/generated_images/Blackwork_mandala_tattoo_art_9245f8fa.png";
import realism1 from "@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png";
import realism2 from "@assets/generated_images/Realistic_wolf_tattoo_design_516e3955.png";
import minimal1 from "@assets/generated_images/Minimal_line_art_tattoo_2f80728b.png";
import minimal2 from "@assets/generated_images/Minimal_geometric_shapes_tattoo_3ab18434.png";
import abstract1 from "@assets/generated_images/Abstract_watercolor_tattoo_style_f0323457.png";
import abstract2 from "@assets/generated_images/Abstract_geometric_composition_tattoo_ce648dc1.png";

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
    {
      name: "Alex Kim",
      specialty: "Minimal & Abstract",
      bio: "Alex creates contemporary minimal and abstract designs that are both subtle and striking, perfect for those seeking understated elegance.",
      image: artist3,
      portfolioImages: [minimal1, abstract1, realism2],
    },
    {
      name: "Jordan Lee",
      specialty: "All Styles",
      bio: "A versatile artist with 10+ years of experience across all tattoo styles. Jordan brings technical mastery and creative vision to every piece.",
      image: artist4,
      portfolioImages: [abstract2, minimal2, blackwork2],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight" data-testid="text-page-title">
              Meet Our Artists
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert tattoo artists with diverse specialties and years of experience creating exceptional permanent art
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-12">
            {artists.map((artist, index) => (
              <div
                key={artist.name}
                style={{
                  animation: `fadeIn 0.6s ease-out ${index * 0.15}s backwards`,
                }}
              >
                <ArtistCard {...artist} />
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </main>
      <Footer />
    </div>
  );
}
