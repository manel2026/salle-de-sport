import { Link } from "react-router-dom"; 
import { useState } from "react";
import { Menu, X, Dumbbell, Shield } from "lucide-react"; 

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-black/90 backdrop-blur-md shadow-md fixed w-full z-50 top-0 left-0 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <Dumbbell className="h-8 w-8 text-orange-500 transition-transform group-hover:rotate-12" />
            <span className="text-2xl font-extrabold text-white tracking-tighter">
              POWER<span className="text-orange-500">FIT</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-orange-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Accueil
            </Link>
            <Link to="/programmes" className="text-gray-300 hover:text-orange-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Programmes
            </Link>
            <Link to="/tarifs" className="text-gray-300 hover:text-orange-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Tarifs
            </Link>
            <Link to="/contact" className="text-gray-300 hover:text-orange-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Contact
            </Link>

            <Link 
              to="/admin/login" 
              className="flex items-center gap-2 text-gray-300 hover:text-orange-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              title="Accès réservé au personnel"
            >
              <Shield size={16} />
              <span className="hidden lg:inline">Admin</span>
            </Link>
            {/* ----------------------------- */}

            <button className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-full font-semibold transition-all shadow-lg hover:shadow-orange-500/30">
             <Link to="/contact">S'inscrire</Link>
            </button>
          </div>

          {/* Bouton Hamburger */}
          <div className="md:hidden z-50">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <div className="md:hidden absolute w-full z-40 bg-black/95 backdrop-blur-xl border-b border-white/10 animate-fade-in-down shadow-2xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)} 
              className="text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-orange-600/20 transition-colors"
            >
              Accueil
            </Link>
            <Link 
              to="/programmes" 
              onClick={() => setIsMenuOpen(false)} 
              className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:bg-orange-600/20 transition-colors"
            >
              Programmes
            </Link>
            <Link 
              to="/tarifs" 
              onClick={() => setIsMenuOpen(false)} 
              className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:bg-orange-600/20 transition-colors"
            >
              Tarifs
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setIsMenuOpen(false)} 
              className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:bg-orange-600/20 transition-colors"
            >
              Contact
            </Link>
            
            {/* --- NOUVEAU : BOUTON ADMIN MOBILE --- */}
            <Link 
              to="/admin/login" 
              onClick={() => setIsMenuOpen(false)} 
              className="flex items-center gap-3 text-gray-300 block px-3 py-3 rounded-md text-base font-medium hover:bg-orange-600/20 transition-colors border border-gray-700 hover:border-orange-500 mt-4"
            >
              <Shield size={18} className="text-gray-400" />
              <span>Espace Admin</span>
            </Link>
            {/* ----------------------------- */}

            <button 
              onClick={() => setIsMenuOpen(false)}
              className="w-full mt-4 bg-orange-600 text-white px-3 py-3 rounded-md text-base font-bold hover:bg-orange-700 transition-colors shadow-lg"
            >
              S'inscrire maintenant
            </button>
          </div>
        </div>
      )} 
    </nav>
  );
};

export default Navbar;