import ProductGrid from '../ProductGrid/ProductGrid';
import './FeaturedCollection.css';

const FeaturedCollection = () => {
  return (
    <section className="featured" id="featured">
      <h2 className="section-title">Featured Products</h2>
      <ProductGrid />
    </section>
  );
};
export default FeaturedCollection;