import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Phone, Mail, Heart } from 'lucide-react';
import { NAV_LINKS, BRAND_NAME, createWhatsAppLink, WHATSAPP_NUMBER } from './constants';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <span className="serif-font text-2xl font-bold text-brand-black tracking-wide">
              RD<span className="text-brand-gold">.</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm uppercase tracking-widest font-medium transition-colors duration-200 ${
                  location.pathname === link.path 
                    ? 'text-brand-gold border-b-2 border-brand-gold' 
                    : 'text-brand-black hover:text-brand-gold'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-brand-black hover:text-brand-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 text-base font-medium text-center ${
                  location.pathname === link.path 
                    ? 'text-brand-gold bg-gray-50' 
                    : 'text-brand-black hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Brand */}
          <div>
            <h3 className="serif-font text-2xl font-bold mb-4">
              RD Frame Design<span className="text-brand-gold">.</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Turning your precious memories into timeless masterpieces. 
              Quality frames, emotional value, and fast delivery.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href={`https://instagram.com/`} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-gold transition">
                <Instagram size={24} />
              </a>
              <a href={createWhatsAppLink("Hi, I want to inquire about a frame.")} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-gold transition">
                <Phone size={24} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-3">
            <h4 className="text-brand-gold uppercase tracking-wider text-sm font-semibold mb-2">Quick Links</h4>
            {NAV_LINKS.map(link => (
              <Link key={link.name} to={link.path} className="text-gray-300 hover:text-white transition text-sm">
                {link.name}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-brand-gold uppercase tracking-wider text-sm font-semibold mb-4">Contact Us</h4>
            <div className="flex flex-col space-y-3 items-center md:items-start text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <Phone size={16} className="text-brand-gold" /> +{WHATSAPP_NUMBER}
              </span>
              <span className="flex items-center gap-2">
                <Mail size={16} className="text-brand-gold" /> contact@rdframedesign.com
              </span>
              <span className="flex items-center gap-2">
                <Heart size={16} className="text-brand-gold" /> Made with Love in India
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-darkGrey mt-10 pt-6 text-center text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// --- MAIN APP ---

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Sticky WhatsApp Button */}
        <a 
          href={createWhatsAppLink("Hi, I need help with an order.")}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] transition-transform hover:scale-110 z-50 flex items-center justify-center"
          aria-label="Chat on WhatsApp"
        >
          <Phone size={28} fill="white" />
        </a>
      </div>
    </Router>
  );
};

export default App;