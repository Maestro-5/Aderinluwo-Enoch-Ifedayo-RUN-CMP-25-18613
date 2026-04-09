import Header from './components/Header/Header';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Collection from './components/Collection/Collection';
import FeaturedCollection from './components/FeaturedCollection/FeaturedCollection';
import Newsletter from './components/Newsletter/Newsletter';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Navbar />
      <Hero />
      <Collection />
      <FeaturedCollection />
      <About />
      <Newsletter />
      <Footer />
    </div>
  );
}
export default App;