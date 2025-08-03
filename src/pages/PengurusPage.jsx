import { dewanPengawas, pengurusInti, divisi } from '../data';
import PersonCard from '../components/PersonCard';
import DivisionCard from '../components/DivisionCard';
import React, { useState, useEffect } from 'react';
import { ChevronDown, Users, Award, Target } from 'lucide-react';

const PengurusPage = () => {
  const [activeSection, setActiveSection] = useState('dewan');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #23246e 0%, #2d2f7a 50%, #373986 100%)' }}>
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(165, 234, 238, 0.2) 50%, transparent 100%)' }}></div>
        
        {/* Animated background elements */}
        <div className="absolute top-10 left-10 w-20 h-20 rounded-full animate-pulse" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}></div>
        <div className="absolute top-32 right-20 w-16 h-16 rounded-full animate-bounce" style={{ backgroundColor: 'rgba(165, 234, 238, 0.3)', animationDelay: '0.7s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 rounded-full animate-pulse" style={{ backgroundColor: 'rgba(165, 234, 238, 0.25)', animationDelay: '1s' }}></div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center rounded-full px-6 py-2 mb-6" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)', backdropFilter: 'blur(4px)' }}>
              <Award className="mr-2" size={20} style={{ color: '#a5eaee' }} />
              <span className="font-medium" style={{ color: '#a5eaee' }}>Struktur Organisasi</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Struktur 
              <span className="block" style={{ color: '#a5eaee' }}>Kepengurusan</span>
            </h1>
            
            <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
              Memimpin dengan integritas dan inovasi untuk masa depan yang berkelanjutan
            </p>
            
            <div className="inline-flex items-center rounded-full px-8 py-3 text-white font-semibold" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)' }}>
              <span>Periode 2025-2029</span>
            </div>
          </div>
          
          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown size={32} style={{ color: '#a5eaee' }} />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-10 border-b border-gray-100 shadow-sm" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(4px)' }}>
        <div className="max-w-6xl mx-auto px-4">
          <nav className="flex space-x-8 py-4 justify-center">
            {[
              { id: 'dewan', label: 'Dewan Pengawas', icon: Users },
              { id: 'inti', label: 'Pengurus Inti', icon: Award },
              { id: 'divisi', label: 'Divisi', icon: Target }
            ].map((item) => (
             <button
  key={item.id}
  onClick={() => scrollToSection(item.id)}
  className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
    activeSection === item.id
      ? 'text-white shadow-lg bg-[#23246e]'
      : 'text-gray-600 hover:text-[#23246e] hover:bg-[rgba(165,234,238,0.2)]'
  }`}
>
  <item.icon className="mr-2" size={18} />
  {item.label}
</button>

            ))}
          </nav>
        </div>
      </div>

      {/* Content Sections */}
      <div className="space-y-20 py-16">
        {/* Dewan Pengawas */}
        <section id="dewan" className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center rounded-full px-6 py-2 mb-4" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}>
              <Users className="mr-2" size={20} style={{ color: '#23246e' }} />
              <span className="font-medium" style={{ color: '#23246e' }}>Dewan Pengawas</span>
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#23246e' }}>Dewan Pengawas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tim ahli yang memberikan pengawasan strategis dan memastikan tata kelola organisasi yang baik
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dewanPengawas.map((person, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: 'fadeInUp 0.6s ease-out both'
                }}
              >
                <div className="p-6 text-white" style={{ background: 'linear-gradient(135deg, #23246e 0%, #373986 100%)' }}>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}>
                    <Users size={24} style={{ color: '#a5eaee' }} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{person.name}</h3>
                  <p className="font-medium" style={{ color: '#a5eaee' }}>{person.position}</p>
                </div>
                <div className="p-6">
                  <div className="h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #23246e 0%, #a5eaee 100%)' }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pengurus Inti */}
        <section id="inti" className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center rounded-full px-6 py-2 mb-4" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}>
              <Award className="mr-2" size={20} style={{ color: '#23246e' }} />
              <span className="font-medium" style={{ color: '#23246e' }}>Pengurus Inti</span>
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#23246e' }}>Pengurus Inti</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kepemimpinan eksekutif yang menjalankan visi dan misi organisasi dengan dedikasi tinggi
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pengurusInti.map((person, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center transform hover:-translate-y-2 hover:scale-105"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: 'fadeInUp 0.6s ease-out both'
                }}
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, rgba(165, 234, 238, 0.3) 0%, rgba(165, 234, 238, 0.1) 100%)' }}>
                    <person.icon className="group-hover:scale-110 transition-transform duration-300" size={32} style={{ color: '#23246e' }} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: '#23246e' }}></div>
                </div>
                
                <h3 className="text-lg font-bold mb-2 group-hover:text-opacity-80 transition-colors duration-300" style={{ color: '#23246e' }}>
                  {person.name}
                </h3>
                <p className="text-gray-600 font-medium mb-4">{person.position}</p>
                
                <div className="h-1 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{ background: 'linear-gradient(90deg, #23246e 0%, #a5eaee 100%)' }}></div>
              </div>
            ))}
          </div>
        </section>

        {/* Divisi */}
        <section id="divisi" className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center rounded-full px-6 py-2 mb-4" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}>
              <Target className="mr-2" size={20} style={{ color: '#23246e' }} />
              <span className="font-medium" style={{ color: '#23246e' }}>Divisi</span>
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#23246e' }}>Divisi Kerja</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tim spesialis yang fokus pada bidang keahlian masing-masing untuk mencapai tujuan organisasi
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {divisi.map((div, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-1"
                style={{
                  animationDelay: `${index * 0.15}s`,
                  animation: 'fadeInUp 0.6s ease-out both'
                }}
              >
<div
  className="p-6"
  style={{
    background: 'linear-gradient(90deg, #23246e 0%, #373986 100%)',
  }}
>
  <div className="flex items-center gap-4 mb-4">
    <div
      className="w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
      style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}
    >
      <Target size={20} style={{ color: '#a5eaee' }} />
    </div>

    <h3 className="text-2xl font-bold text-white mb-2">
      {div.name}
    </h3>
  </div>

  <p style={{ color: 'rgba(165, 234, 238, 0.8)' }}>
    {div.description}
  </p>
</div>

                
                <div className="p-6">
                  <DivisionCard division={div} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer CTA */}
      <div className="py-16 mt-20" style={{ background: 'linear-gradient(90deg, #23246e 0%, #373986 100%)' }}>
        <div className="max-w-4xl mx-auto text-center px-4">
          <h3 className="text-3xl font-bold text-white mb-4">
            Bergabunglah dengan Tim Kami
          </h3>
          <p className="text-lg mb-8" style={{ color: 'rgba(165, 234, 238, 0.9)' }}>
            Mari bersama-sama membangun masa depan yang lebih baik melalui kolaborasi dan inovasi
          </p>
          <button 
            className="px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-lg hover:scale-105"
            style={{ backgroundColor: '#a5eaee', color: '#23246e' }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#a5eaee';
            }}
          >
            Hubungi Kami
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default PengurusPage;