import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-gray-900">Logo</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('project-o')} className="text-gray-700 hover:text-gray-900 transition-colors">
              Project-O
            </button>
            <button onClick={() => scrollToSection('products')} className="text-gray-700 hover:text-gray-900 transition-colors">
              Our Products
            </button>
            <button onClick={() => scrollToSection('data-suite')} className="text-gray-700 hover:text-gray-900 transition-colors">
              Data Augmentation Suite
            </button>
            {/* <button onClick={() => scrollToSection('team')} className="text-gray-700 hover:text-gray-900 transition-colors">
              Our Team
            </button> */}
            <button className="text-gray-700 hover:text-gray-900 transition-colors">
              Partners
            </button>
            <button className="bg-slate-800 text-white px-6 py-2.5 rounded-lg hover:bg-slate-900 transition-colors">
              Contact Us
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-gray-900">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-4">
            <button onClick={() => scrollToSection('project-o')} className="block w-full text-left text-gray-700 hover:text-gray-900">
              Project-O
            </button>
            <button onClick={() => scrollToSection('products')} className="block w-full text-left text-gray-700 hover:text-gray-900">
              Our Products
            </button>
            <button onClick={() => scrollToSection('data-suite')} className="block w-full text-left text-gray-700 hover:text-gray-900">
              Data Augmentation Suite
            </button>
            {/* <button onClick={() => scrollToSection('team')} className="block w-full text-left text-gray-700 hover:text-gray-900">
              Our Team
            </button> */}
            <button className="block w-full text-left text-gray-700 hover:text-gray-900">
              Partners
            </button>
            <button className="w-full bg-slate-800 text-white px-6 py-2.5 rounded-lg hover:bg-slate-900">
              Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
