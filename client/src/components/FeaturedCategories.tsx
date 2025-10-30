import { useInView } from "@/hooks/use-in-view";
import CategoryCard from "./CategoryCard";
import blackworkImage from "@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png";
import realismImage from "@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png";
import minimalImage from "@assets/generated_images/Minimal_line_art_tattoo_2f80728b.png";
import abstractImage from "@assets/generated_images/Abstract_watercolor_tattoo_style_f0323457.png";

export default function FeaturedCategories() {
  const heading = useInView({ threshold: 0.3 });
  const card1 = useInView({ threshold: 0.2 });
  const card2 = useInView({ threshold: 0.2 });
  const card3 = useInView({ threshold: 0.2 });
  const card4 = useInView({ threshold: 0.2 });

  const categories = [
    { title: "Blackwork", image: blackworkImage, href: "/tattoos", viewRef: card1 },
    { title: "Realism", image: realismImage, href: "/tattoos", viewRef: card2 },
    { title: "Minimal", image: minimalImage, href: "/tattoos", viewRef: card3 },
    { title: "Abstract", image: abstractImage, href: "/tattoos", viewRef: card4 },
  ];

  return (
    <section className="py-20 md:py-32 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <div ref={heading.ref} className="text-center mb-16">
          <h2 
            className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight transition-all duration-1000 ${
              heading.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            data-testid="text-styles-title"
          >
            Our Signature Styles
          </h2>
          <p 
            className={`text-muted-foreground text-lg max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              heading.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Explore our diverse range of tattoo artistry, each style crafted with precision and passion
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <div
              key={category.title}
              ref={category.viewRef.ref}
              className={`transition-all duration-700 ${
                category.viewRef.isInView 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CategoryCard title={category.title} image={category.image} href={category.href} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
