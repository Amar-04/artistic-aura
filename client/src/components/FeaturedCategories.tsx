import CategoryCard from "./CategoryCard";
import blackworkImage from "@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png";
import realismImage from "@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png";
import minimalImage from "@assets/generated_images/Minimal_line_art_tattoo_2f80728b.png";
import abstractImage from "@assets/generated_images/Abstract_watercolor_tattoo_style_f0323457.png";

export default function FeaturedCategories() {
  const categories = [
    { title: "Blackwork", image: blackworkImage, href: "/tattoos" },
    { title: "Realism", image: realismImage, href: "/tattoos" },
    { title: "Minimal", image: minimalImage, href: "/tattoos" },
    { title: "Abstract", image: abstractImage, href: "/tattoos" },
  ];

  return (
    <section className="py-20 md:py-32 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight" 
            data-testid="text-styles-title"
            style={{ animation: 'fadeInUp 0.8s ease-out backwards' }}
          >
            Our Signature Styles
          </h2>
          <p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}
          >
            Explore our diverse range of tattoo artistry, each style crafted with precision and passion
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <div
              key={category.title}
              style={{
                animation: `fadeInScale 0.6s ease-out ${0.4 + index * 0.1}s backwards`,
              }}
            >
              <CategoryCard {...category} />
            </div>
          ))}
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
    </section>
  );
}
