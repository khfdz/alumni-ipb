import React, { useState, useEffect } from 'react';
import { Users, Target, Eye, BookOpen, Award, MapPin, Mail, Phone } from 'lucide-react';

const TentangPage = () => {
  const [activeSection, setActiveSection] = useState('profil');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const sections = [
    { id: 'profil', label: 'Profil Organisasi', icon: Users },
    { id: 'visi', label: 'Visi & Misi', icon: Target }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#23246e] via-[#2d2f7a] to-[#373986] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className={`relative container mx-auto px-6 py-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-[#a5eaee] text-[#23246e] px-6 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg">
              <MapPin className="w-4 h-4 mr-2" />
              Karawang, Jawa Barat
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Alumni IPB
              <span className="block text-[#a5eaee]">Karawang</span>
            </h1>
            <p className="text-xl md:text-xl opacity-90 leading-relaxed">
              Dewan Pengurus Cabang (DPC) Himpunan Alumni Institut Pertanian Bogor
            </p>
          
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-[#a5eaee] rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white rounded-full opacity-10 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-[#a5eaee] rounded-full opacity-15 animate-ping"></div>
      </div>

     {/* Navigation Tabs */}
<div
  className="sticky top-0 z-40 shadow-sm border-b border-gray-100"
  style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(4px)' }}
>
  <div className="container mx-auto px-6">
    <div className="flex justify-center space-x-4 py-4">
      {sections.map((section) => {
        const IconComponent = section.icon;
        return (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeSection === section.id
                ? 'text-white shadow-lg bg-[#23246e]'
                : 'text-gray-600 hover:text-[#23246e] hover:bg-[rgba(165,234,238,0.2)]'
            }`}
          >
            <IconComponent className="mr-2" size={18} />
            {section.label}
          </button>
        );
      })}
    </div>
  </div>
</div>


      {/* Content Sections */}
      <div className="container mx-auto px-6 py-16">
        {/* Profil Organisasi */}
        {activeSection === 'profil' && (
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-4xl font-bold text-[#23246e] mb-6">
                  Profil Singkat Organisasi
                </h2>
                <div className="w-24 h-1 bg-[#a5eaee] mx-auto mb-8"></div>
                <p className="text-md text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Mengenal lebih dekat Dewan Pengurus Cabang Alumni IPB Karawang dan perannya dalam membangun jaringan alumni yang solid dan berkualitas.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div className="order-2 md:order-1">
                  <div className="bg-gradient-to-br from-[#23246e] to-[#373986] text-white p-8 rounded-3xl shadow-2xl">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <BookOpen className="w-8 h-8 mr-3 text-[#a5eaee]" />
                      Tentang Kami
                    </h3>
                    <p className="text-lg leading-relaxed mb-6 opacity-90">
                      Dewan Pengurus Cabang (DPC) Himpunan Alumni Institut Pertanian Bogor Karawang merupakan wadah berkumpulnya para alumni IPB yang berdomisili di wilayah Karawang dan sekitarnya.
                    </p>
                    <p className="text-lg leading-relaxed opacity-90">
                      Kami berkomitmen untuk membangun jaringan yang kuat, saling mendukung dalam pengembangan karir, dan berkontribusi positif bagi masyarakat Karawang.
                    </p>
                  </div>
                </div>
                
                <div className="order-1 md:order-2">
                  <div className="relative">
                    <div className="bg-[#a5eaee] rounded-3xl p-8 shadow-xl">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-[#23246e] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-white" />
                          </div>
                          <h4 className="text-lg font-bold text-[#23246e] mb-2">Alumni Aktif</h4>
                          <p className="text-[#23246e] opacity-80">Jaringan Luas</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-[#23246e] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Award className="w-8 h-8 text-white" />
                          </div>
                          <h4 className="text-lg font-bold text-[#23246e] mb-2">Prestasi</h4>
                          <p className="text-[#23246e] opacity-80">Berkualitas</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#23246e] rounded-full opacity-20"></div>
                  </div>
                </div>
              </div>

              {/* Kegiatan Utama */}
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Users,
                    title: 'Networking',
                    description: 'Memfasilitasi pertemuan dan networking antar alumni untuk saling berbagi pengalaman dan peluang.'
                  },
                  {
                    icon: BookOpen,
                    title: 'Pengembangan',
                    description: 'Menyelenggarakan program pengembangan kompetensi dan keterampilan profesional bagi para alumni.'

                  },
                  {
                    icon: Award,
                    title: 'Kontribusi',
                    description: 'Berkontribusi aktif dalam pembangunan masyarakat Karawang melalui berbagai program sosial.'
                  }
                ].map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={index} className="group">
                      <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-[#a5eaee] group-hover:transform group-hover:-translate-y-2">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#23246e] to-[#373986] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-[#23246e] mb-4">{item.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Visi dan Misi */}
        {activeSection === 'visi' && (
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-[#23246e] mb-6">
                  Visi & Misi
                </h2>
                <div className="w-24 h-1 bg-[#a5eaee] mx-auto mb-8"></div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Landasan dan arah pergerakan organisasi dalam mencapai tujuan bersama untuk kemajuan alumni dan masyarakat.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Visi */}
                <div className="group">
                  <div className="bg-gradient-to-br from-[#23246e] via-[#2d2f7a] to-[#373986] text-white rounded-3xl p-10 shadow-2xl group-hover:transform group-hover:-translate-y-4 transition-all duration-500">
                    <div className="flex items-center mb-8">
                      <div className="w-16 h-16 bg-[#a5eaee] rounded-2xl flex items-center justify-center mr-6">
                        <Eye className="w-8 h-8 text-[#23246e]" />
                      </div>
                      <h3 className="text-3xl font-bold">Visi</h3>
                    </div>
                    <div className="relative">
                      <p className="text-xl leading-relaxed opacity-95 font-medium">
                        "Menjadi organisasi alumni IPB terdepan di Karawang yang berperan aktif dalam memajukan kesejahteraan anggota dan berkontribusi nyata bagi pembangunan masyarakat serta bangsa."
                      </p>
                      <div className="absolute -top-4 -left-4 text-6xl text-[#a5eaee] opacity-30 font-serif">"</div>
                      <div className="absolute -bottom-4 -right-4 text-6xl text-[#a5eaee] opacity-30 font-serif">"</div>
                    </div>
                  </div>
                </div>

                {/* Misi */}
                <div className="group">
                  <div className="bg-white rounded-3xl p-10 shadow-2xl border-4 border-[#a5eaee] group-hover:transform group-hover:-translate-y-4 transition-all duration-500">
                    <div className="flex items-center mb-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#23246e] to-[#373986] rounded-2xl flex items-center justify-center mr-6">
                        <Target className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold text-[#23246e]">Misi</h3>
                    </div>
                    <div className="space-y-6">
                      {[
                        'Membangun jaringan komunikasi dan kerjasama yang solid antar alumni IPB di Karawang',
                        'Menyelenggarakan program pengembangan kompetensi dan keterampilan untuk peningkatan karir alumni',
                        'Memfasilitasi kegiatan sosial dan pengabdian masyarakat sebagai wujud kepedulian terhadap lingkungan',
                        'Menjadi jembatan komunikasi antara alumni dengan almamater IPB',
                        'Mengembangkan potensi ekonomi dan kewirausahaan anggota melalui program pemberdayaan'
                      ].map((misi, index) => (
                        <div key={index} className="flex items-start group-hover:transform group-hover:translate-x-2 transition-transform duration-300" style={{transitionDelay: `${index * 100}ms`}}>
                          <div className="w-8 h-8 bg-[#a5eaee] rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-[#23246e] font-bold text-sm">{index + 1}</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed text-lg">{misi}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-[#a5eaee] to-[#b8eef2] rounded-3xl p-12 shadow-xl">
                  <h3 className="text-3xl font-bold text-[#23246e] mb-6">
                    Bergabunglah Dengan Kami
                  </h3>
                  <p className="text-xl text-[#23246e] opacity-80 mb-8 max-w-2xl mx-auto">
                    Mari bersama-sama membangun jaringan alumni yang kuat dan berkontribusi untuk kemajuan Karawang
                  </p>
                  <div className="flex flex-wrap justify-center gap-6">
                    <button className="bg-[#23246e] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#2d2f7a] transition-colors duration-300 flex items-center shadow-lg hover:shadow-xl">
                      <Mail className="w-5 h-5 mr-3" />
                      Hubungi Kami
                    </button>
                    <button className="bg-white text-[#23246e] px-8 py-4 rounded-full font-semibold text-lg border-2 border-[#23246e] hover:bg-[#23246e] hover:text-white transition-all duration-300 flex items-center shadow-lg hover:shadow-xl">
                      <Phone className="w-5 h-5 mr-3" />
                      Informasi Lebih Lanjut
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TentangPage;