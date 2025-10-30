import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";

interface GalleryItem {
  id: string;
  image: string;
  category: string;
  alt: string;
}

interface GalleryGridProps {
  items: GalleryItem[];
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [key, setKey] = useState(0);

  const categories = ["All", "Blackwork", "Realism", "Minimal", "Abstract"];

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    setKey(prev => prev + 1);
  }, [selectedCategory]);

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-3 justify-center sticky top-20 bg-background/95 backdrop-blur-sm py-6 z-40">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            data-testid={`button-filter-${category.toLowerCase()}`}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredItems.map((item, index) => {
          const itemView = useInView({ threshold: 0.1 });
          return (
            <div
              key={`${item.id}-${key}`}
              ref={itemView.ref}
              className={`group relative aspect-square overflow-hidden rounded-lg cursor-pointer hover-elevate active-elevate-2 transition-all duration-500 ${
                itemView.isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
              data-testid={`img-gallery-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
                  View Details
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
