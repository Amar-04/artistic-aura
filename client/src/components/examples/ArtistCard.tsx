import ArtistCard from '../ArtistCard';
import artistImage from '@assets/generated_images/Female_tattoo_artist_portrait_d8064f84.png';
import portfolio1 from '@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png';
import portfolio2 from '@assets/generated_images/Blackwork_mandala_tattoo_art_9245f8fa.png';
import portfolio3 from '@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png';

export default function ArtistCardExample() {
  return (
    <div className="max-w-md">
      <ArtistCard
        name="Sarah Chen"
        specialty="Blackwork Specialist"
        bio="With 8 years of experience, Sarah specializes in bold blackwork and intricate geometric designs that push creative boundaries."
        image={artistImage}
        portfolioImages={[portfolio1, portfolio2, portfolio3]}
      />
    </div>
  );
}
