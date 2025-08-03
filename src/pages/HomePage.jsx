import { MapPin, Shield, Crown, Users, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import React from 'react';

// Mock events data
const events = [
  {
    id: 1,
    title: "Rapat Kerja Tahunan 2025",
    date: "2025-02-15",
    location: "Hotel Santika Karawang",
    image: "/api/placeholder/300/200",
    category: "Meeting"
  },
  {
    id: 2,
    title: "Bakti Sosial Ramadan",
    date: "2025-03-20", 
    location: "Desa Tegal Sawah",
    image: "/api/placeholder/300/200",
    category: "Social"
  },
  {
    id: 3,
    title: "Workshop Kewirausahaan",
    date: "2025-04-10",
    location: "Gedung Serbaguna",
    image: "/api/placeholder/300/200", 
    category: "Workshop"
  }
];

const EventCard = ({ event }) => (
  <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100">
    <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="relative h-48 overflow-hidden">
      <img 
        src={event.image} 
        alt={event.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-700 rounded-full">
          {event.category}
        </span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
        {event.title}
      </h3>
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <Calendar size={14} className="text-green-500" />
          <span>{new Date(event.date).toLocaleDateString('id-ID')}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin size={14} className="text-blue-500" />
          <span>{event.location}</span>
        </div>
      </div>
      <button className="mt-4 flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium group-hover:translate-x-1 transition-transform">
        <span>Selengkapnya</span>
        <ArrowRight size={14} />
      </button>
    </div>
  </div>
);

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Banner */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="../../public/images/Banner.jpeg" 
            alt="Alumni IPB Karawang Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#23246e]/80 via-[#23246e]/60 to-[#23246e]/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#23246e]/70 via-transparent to-transparent"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-[#a5eaee]/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#a5eaee]/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-6">
          <div className="mb-6 flex justify-center">
            <div className="flex items-center space-x-2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full border border-[#a5eaee]/30 shadow-lg">
              <Sparkles className="text-[#23246e]" size={20} />
              <span className="text-sm font-medium text-[#23246e]">Periode 2025-2029</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[#a5eaee] to-white bg-clip-text text-transparent">
              Alumni IPB
            </span>
            <br />
            <span className="text-white">Karawang</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-100 font-light leading-relaxed max-w-3xl mx-auto">
            Dewan Pengurus Cabang (DPC) Himpunan Alumni Institut Pertanian Bogor
          </p>
          
          <div className="flex items-center justify-center space-x-3 mb-12">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-[#a5eaee]/30">
              <MapPin size={20} className="text-[#a5eaee]" />
              <span className="text-lg font-medium">Kabupaten Karawang</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group bg-gradient-to-r from-[#23246e] to-[#23246e]/90 hover:from-[#23246e]/90 hover:to-[#23246e] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="flex items-center space-x-2">
                <span>Bergabung Dengan Kami</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="bg-white/95 backdrop-blur-md border border-[#a5eaee]/50 text-[#23246e] hover:bg-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg">
              Tentang Kami
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-50">
          <div className="absolute top-20 -left-20 w-80 h-80 bg-[#a5eaee]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 -right-20 w-80 h-80 bg-[#23246e]/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center space-x-2 bg-[#a5eaee]/20 text-[#23246e] px-4 py-2 rounded-full text-sm font-medium mb-4 border border-[#a5eaee]/30">
                  <Shield size={16} />
                  <span>Tentang Kami</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                  Membangun <span className="text-[#23246e]">Karawang</span> Bersama
                </h2>
              </div>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Dewan Pengurus Cabang (DPC) Himpunan Alumni Institut Pertanian Bogor (HA IPB) Kabupaten Karawang 
                  merupakan wadah bagi para alumni IPB yang berdomisili di Kabupaten Karawang untuk bersilaturahmi, 
                  berbagi pengalaman, dan berkontribusi bagi kemajuan daerah.
                </p>
                <p>
                  Dengan periode kepengurusan 2025-2029, kami berkomitmen untuk terus mengembangkan potensi alumni 
                  dan memberikan manfaat bagi masyarakat Karawang melalui berbagai program dan kegiatan.
                </p>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border border-[#a5eaee]/30">
                <MapPin className="text-[#23246e] flex-shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Perum Pesona Grand Blok B No 10</span>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-[#23246e] to-[#23246e]/90 p-8 rounded-3xl shadow-2xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#a5eaee]/20 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#a5eaee]/10 rounded-full -ml-12 -mb-12"></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3">
                    <MapPin size={24} />
                    <span>Sekretariat</span>
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-[#a5eaee]/20">
                      <p className="font-semibold mb-2">Alamat Lengkap</p>
                      <p className="text-white/90 text-sm leading-relaxed">
                        Perum Pesona Grand Blok B No 10<br />
                        Desa Tegal Sawah, Karawang Timur<br />
                        Kabupaten Karawang
                      </p>
                    </div>
                    
                    <button className="w-full bg-[#a5eaee]/20 hover:bg-[#a5eaee]/30 backdrop-blur-sm border border-[#a5eaee]/30 text-white py-3 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2">
                      <MapPin size={16} />
                      <span>Lihat di Peta</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-50/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#a5eaee]/10 to-[#23246e]/5"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-[#23246e]/10 text-[#23246e] px-4 py-2 rounded-full text-sm font-medium mb-4 border border-[#a5eaee]/30">
              <Users size={16} />
              <span>Struktur Organisasi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Organisasi <span className="text-[#23246e]">Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Struktur organisasi yang solid untuk melayani alumni IPB di Karawang
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, number: "6", label: "Dewan Pengawas", gradient: "from-[#23246e] to-[#23246e]/80" },
              { icon: Crown, number: "4", label: "Pengurus Inti", gradient: "from-[#a5eaee] to-[#a5eaee]/80" },
              { icon: Users, number: "5", label: "Divisi", gradient: "from-[#23246e]/80 to-[#a5eaee]" },
              { icon: Calendar, number: "4+", label: "Event Tahunan", gradient: "from-[#a5eaee]/80 to-[#23246e]" }
            ].map((stat, index) => (
              <div key={index} className="group relative">
                <div className="bg-white p-8 rounded-2xl border border-[#a5eaee]/20 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 text-center hover:border-[#23246e]/20">
                  <div className={`bg-gradient-to-br ${stat.gradient} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-4xl font-black text-gray-800 mb-2">{stat.number}</h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Events */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#a5eaee]/20 to-[#23246e]/10 rounded-full opacity-60 blur-3xl -mr-48 -mt-48"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-[#a5eaee]/20 text-[#23246e] px-4 py-2 rounded-full text-sm font-medium mb-4 border border-[#a5eaee]/30">
              <Calendar size={16} />
              <span>Kegiatan Terbaru</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Event & <span className="text-[#23246e]">Kegiatan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Berbagai kegiatan dan program yang telah dan akan kami laksanakan
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {events.slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          <div className="text-center">
            <button className="group bg-gradient-to-r from-[#23246e] to-[#23246e]/90 hover:from-[#23246e]/90 hover:to-[#23246e] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="flex items-center space-x-2">
                <span>Lihat Semua Kegiatan</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;