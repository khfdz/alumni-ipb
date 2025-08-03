import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PengurusPage from './pages/PengurusPage';
// import KegiatanPage from './pages/KegiatanPage';
import ArtikelPage from './pages/ArtikelPage';
import TentangPage from './pages/TentangPage';
import AcaraPage from './pages/AcaraPage';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/pengurus" element={<PengurusPage />} />
            {/* <Route path="/kegiatan" element={<KegiatanPage />} />
            <Route path="/kegiatan/:eventSlug" element={<KegiatanPage />} /> */}
            <Route path="/artikel/:id" element={<ArtikelPage />} />
            <Route path="/tentang" element={<TentangPage />} />
            <Route path="/acara" element={<AcaraPage />} />
            <Route path="/acara/:eventSlug" element={<ArtikelPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;