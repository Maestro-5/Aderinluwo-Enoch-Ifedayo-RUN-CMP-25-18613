import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="top-bar">Free Shipping on orders over $150</div>
      <div className="header-main">
        <h1 className="logo">POSHKAD</h1>
        <div className="header-icons">
          <span>Search</span>
          <span>Account</span>
          <span>Cart (0)</span>
        </div>
      </div>
    </header>
  );
};
export default Header;