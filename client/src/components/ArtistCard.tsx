import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Link } from "wouter";

interface ArtistCardProps {
  name: string;
  specialty: string;
  bio: string;
  image: string;
  portfolioImages?: string[];
}

export default function ArtistCard({ name, specialty, bio, image, portfolioImages }: ArtistCardProps) {
  return (
    <Card className="overflow-visible hover-elevate group" data-testid={`card-artist-${name.toLowerCase().replace(' ', '-')}`}>
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={`${name}, tattoo artist specializing in ${specialty}`}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold mb-2 transition-colors duration-300" data-testid={`text-artist-name-${name.toLowerCase().replace(' ', '-')}`}>
          {name}
        </h3>
        <p className="text-sm font-medium text-muted-foreground mb-4 transition-colors duration-300" data-testid={`text-artist-specialty-${name.toLowerCase().replace(' ', '-')}`}>
          {specialty}
        </p>
        <p className="text-muted-foreground leading-relaxed">{bio}</p>
        
        {portfolioImages && portfolioImages.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mt-4">
            {portfolioImages.map((img, idx) => (
              <div key={idx} className="aspect-square overflow-hidden rounded-md group/portfolio">
                <img
                  src={img}
                  alt={`${name}'s portfolio piece ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/portfolio:scale-125"
                />
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button className="w-full transition-all duration-300" asChild data-testid={`button-book-${name.toLowerCase().replace(' ', '-')}`}>
          <Link href="/contact">Book with {name}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
