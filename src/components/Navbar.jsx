import { useState, useEffect } from 'react'
import { User, ChevronDown, Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.nav-container')) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 nav-container">
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                <div className="text-white text-lg md:text-2xl font-bold">+</div>
              </div>
              <div>
                <span className="text-lg md:text-xl font-bold text-gray-800">PUSKESMAS</span>
                <span className="text-lg md:text-xl font-normal text-gray-600"> SENTOSA</span>
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition px-3 py-2 rounded-lg hover:bg-gray-50"
              >
                <User className="w-5 h-5" />
                <span>Profil</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 border border-gray-200">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">Lihat Profil</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">Pengaturan</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">Keluar</a>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-teal-600 p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#" className="flex items-center px-3 py-3 text-gray-600 hover:text-teal-600 hover:bg-gray-50 rounded-md transition">
              <User className="w-5 h-5 mr-3" />
              Profil
            </a>
            <a href="#" className="flex items-center px-3 py-3 text-gray-600 hover:text-teal-600 hover:bg-gray-50 rounded-md transition">
              <Clipboard className="w-5 h-5 mr-3" />
              Pengaturan
            </a>
            <a href="#" className="flex items-center px-3 py-3 text-gray-600 hover:text-teal-600 hover:bg-gray-50 rounded-md transition">
              <X className="w-5 h-5 mr-3" />
              Keluar
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar