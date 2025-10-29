import { Link } from "wouter";

interface CategoryCardProps {
  title: string;
  image: string;
  href: string;
}

export default function CategoryCard({ title, image, href }: CategoryCardProps) {
  return (
    <Link href={href}>
      <div
        className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer hover-elevate active-elevate-2"
        data-testid={`card-category-${title.toLowerCase()}`}
      >
        <img
          src={image}
          alt={`${title} tattoo style examples`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
          <h3 className="text-2xl md:text-3xl font-bold mb-2" data-testid={`text-category-${title.toLowerCase()}`}>
            {title}
          </h3>
          <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Explore →
          </span>
        </div>
      </div>
    </Link>
  );
}
