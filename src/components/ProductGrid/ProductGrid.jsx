import './ProductGrid.css';

const ProductGrid = () => {
  const products = [
    { id: 1, name: 'Classic Blazer', price: '$145', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=500' },
    { id: 2, name: 'Satin Dress', price: '$210', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=500' },
    { id: 3, name: 'Tailored Pants', price: '$95', img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=500' },
    { id: 4, name: 'Silk Scarf', price: '$45', img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=500' }
  ];

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-item">
          <div className="prod-img-container">
            <img src={product.img} alt={product.name} className="product-image" />
          </div>
          <h4>{product.name}</h4>
          <p>{product.price}</p>
        </div>
      ))}
    </div>
  );
};
export default ProductGrid;