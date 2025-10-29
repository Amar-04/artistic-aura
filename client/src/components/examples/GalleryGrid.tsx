import GalleryGrid from '../GalleryGrid';
import blackwork1 from '@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png';
import blackwork2 from '@assets/generated_images/Blackwork_mandala_tattoo_art_9245f8fa.png';
import realism1 from '@assets/generated_images/Realistic_portrait_tattoo_piece_2a21716a.png';
import realism2 from '@assets/generated_images/Realistic_wolf_tattoo_design_516e3955.png';
import minimal1 from '@assets/generated_images/Minimal_line_art_tattoo_2f80728b.png';
import minimal2 from '@assets/generated_images/Minimal_geometric_shapes_tattoo_3ab18434.png';
import abstract1 from '@assets/generated_images/Abstract_watercolor_tattoo_style_f0323457.png';
import abstract2 from '@assets/generated_images/Abstract_geometric_composition_tattoo_ce648dc1.png';

export default function GalleryGridExample() {
  const mockItems = [
    { id: '1', image: blackwork1, category: 'Blackwork', alt: 'Traditional blackwork tattoo' },
    { id: '2', image: blackwork2, category: 'Blackwork', alt: 'Mandala blackwork design' },
    { id: '3', image: realism1, category: 'Realism', alt: 'Realistic portrait tattoo' },
    { id: '4', image: realism2, category: 'Realism', alt: 'Realistic wolf tattoo' },
    { id: '5', image: minimal1, category: 'Minimal', alt: 'Minimal line art tattoo' },
    { id: '6', image: minimal2, category: 'Minimal', alt: 'Minimal geometric tattoo' },
    { id: '7', image: abstract1, category: 'Abstract', alt: 'Abstract watercolor style' },
    { id: '8', image: abstract2, category: 'Abstract', alt: 'Abstract geometric composition' },
  ];

  return <GalleryGrid items={mockItems} />;
}
