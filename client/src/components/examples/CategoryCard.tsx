import CategoryCard from '../CategoryCard';
import blackworkImage from '@assets/generated_images/Blackwork_traditional_tattoo_design_bb9f6e2c.png';

export default function CategoryCardExample() {
  return (
    <div className="w-80">
      <CategoryCard 
        title="Blackwork" 
        image={blackworkImage}
        href="/tattoos"
      />
    </div>
  );
}
