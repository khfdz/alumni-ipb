import { useState } from 'react';
import { Users, Calendar, Home, Menu, X, Sparkles, Info } from 'lucide-react';
import React from 'react';
import {useLocation, useNavigate} from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

 const navigation = [
    { path: '/', label: 'Beranda', icon: Home },
    { path: '/pengurus', label: 'Pengurus', icon: Users },
    { path: '/tentang', label: 'Tentang', icon: Info },
        { path: '/acara', label: 'Kegiatan', icon: Calendar }
    
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

 const handleNavClick = (path) => {
    navigate(path); // Ganti currentPath dengan navigasi
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-lg shadow-lg border-b border-[#a5eaee]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <button 
              onClick={() => handleNavClick('/')}
              className="group flex items-center space-x-3 transition-transform hover:scale-105"
            >
              <div className="relative bg-gradient-to-br from-[#23246e] to-[#23246e]/80 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#a5eaee]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Users className="text-white relative z-10" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-black text-gray-800 group-hover:text-[#23246e] transition-colors text-left">
                  Alumni IPB
                </h1>
                <p className="text-sm text-gray-500 font-medium text-left">Karawang</p>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navigation.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`group relative flex items-center space-x-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-[#23246e] to-[#23246e]/90 text-white shadow-lg'
                      : 'text-gray-600 hover:text-[#23246e] hover:bg-[#a5eaee]/10'
                  }`}
                >
                  {isActive(item.path) && (
                    <div className="absolute inset-0 bg-gradient-to-r from-[#a5eaee]/20 to-transparent rounded-2xl"></div>
                  )}
                  <item.icon size={18} className="relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                  {isActive(item.path) && (
                    <Sparkles size={14} className="relative z-10 text-[#a5eaee] animate-pulse" />
                  )}
                </button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <button className="group bg-gradient-to-r from-[#a5eaee] to-[#a5eaee]/80 hover:from-[#a5eaee]/90 hover:to-[#a5eaee] text-[#23246e] px-6 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border border-[#a5eaee]/30">
                <span className="flex items-center space-x-2">
                  <Users size={16} />
                  <span>Bergabung</span>
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden relative p-3 rounded-2xl hover:bg-[#a5eaee]/10 transition-all duration-300 group"
            >
              <div className="relative">
                {mobileMenuOpen ? (
                  <X size={24} className="text-[#23246e] transition-transform group-hover:scale-110" />
                ) : (
                  <Menu size={24} className="text-[#23246e] transition-transform group-hover:scale-110" />
                )}
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fadeIn"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          
          {/* Mobile Menu */}
          <div className="lg:hidden fixed top-0 right-0 w-80 h-full bg-white/95 backdrop-blur-xl shadow-2xl z-50 transform transition-transform duration-300 border-l border-[#a5eaee]/20">
            <div className="p-6">
              {/* Mobile Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-[#23246e] to-[#23246e]/80 w-10 h-10 rounded-xl flex items-center justify-center">
                    <Users className="text-white" size={20} />
                  </div>
                  <div>
                    <h2 className="font-bold text-[#23246e]">Alumni IPB</h2>
                    <p className="text-xs text-gray-500">Karawang</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl hover:bg-[#a5eaee]/10 transition-colors"
                >
                  <X size={20} className="text-gray-600" />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-2 mb-8">
                {navigation.map((item, index) => (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`group flex items-center space-x-4 w-full px-4 py-4 rounded-2xl transition-all duration-300 ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-[#23246e] to-[#23246e]/90 text-white shadow-lg'
                        : 'text-gray-600 hover:text-[#23246e] hover:bg-[#a5eaee]/10'
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className={`p-2 rounded-xl ${
                      isActive(item.path) 
                        ? 'bg-white/20' 
                        : 'group-hover:bg-[#a5eaee]/20'
                    } transition-colors`}>
                      <item.icon size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <span className="font-medium">{item.label}</span>
                    </div>
                    {isActive(item.path) && (
                      <Sparkles size={16} className="text-[#a5eaee] animate-pulse" />
                    )}
                  </button>
                ))}
              </div>

              {/* Mobile CTA */}
              <div className="border-t border-[#a5eaee]/20 pt-6">
                <button className="w-full bg-gradient-to-r from-[#a5eaee] to-[#a5eaee]/80 text-[#23246e] px-6 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border border-[#a5eaee]/30">
                  <span className="flex items-center justify-center space-x-2">
                    <Users size={18} />
                    <span>Bergabung Dengan Kami</span>
                  </span>
                </button>
              </div>

              {/* Mobile Footer */}
              <div className="mt-8 pt-6 border-t border-[#a5eaee]/20">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-2">Periode 2025-2029</p>
                  <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
                    <div className="w-2 h-2 bg-[#a5eaee] rounded-full animate-pulse"></div>
                    <span>DPC Himpunan Alumni IPB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navigation;