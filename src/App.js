import React from 'react';
import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';



import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import TopCategories from './components/TopCategories';
import Menu from './components/Menu';
import Product from './components/Product';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Blogs from './components/Blogs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About />
      <TopCategories />
      <Menu />
      <Product />
      <Gallery />
      <Contact />
      <Blogs />
      <Footer />
    </div>
  );
}

export default App;
