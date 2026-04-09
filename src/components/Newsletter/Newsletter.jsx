import './Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter">
      <h3>JOIN THE CLUB</h3>
      <p>Subscribe to receive updates and exclusive offers.</p>
      <div className="input-group">
        <input type="email" placeholder="Enter your email" />
        <button>SUBSCRIBE</button>
      </div>
    </section>
  );
};
export default Newsletter;