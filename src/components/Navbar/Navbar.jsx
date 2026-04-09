import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#collection">New Arrivals</a></li>
        <li><a href="#featured">Trending</a></li>
        <li><a href="#about">Our Story</a></li>
      </ul>
    </nav>
  );
};
export default Navbar;