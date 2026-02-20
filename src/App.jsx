import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ObraXPage from './pages/ObraXPage';
import TurnomaticoPage from './pages/TurnomaticoPage';
import ClubSyncPage from './pages/ClubSyncPage';
import SynkroPage from './pages/SynkroPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/obrax" element={<ObraXPage />} />
          <Route path="/turnomatico" element={<TurnomaticoPage />} />
          <Route path="/clubsync" element={<ClubSyncPage />} />
          <Route path="/synkro" element={<SynkroPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
