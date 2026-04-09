import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url('/hero-bg.jpg')`, backgroundSize: 'cover' }}>
      <div className="hero-content">
        <h2>ELEGANCE REDEFINED</h2>
        <p>Discover the New Spring Collection</p>
        <button className="shop-btn">SHOP NOW</button>
      </div>
    </section>
  );
};
export default Hero;