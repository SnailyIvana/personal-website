import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Qualifications from './pages/Qualifications.jsx';
import Activities from './pages/Activities.jsx';
import SnailDash from './pages/SnailDash.jsx';

const TITLES = {
  '/': 'Home',
  '/portfolio': 'Portfolio',
  '/qualifications': 'Qualifications',
  '/activities': 'Activities',
  '/sandbox': 'Snail Dash',
};

export default function App() {
  const { pathname } = useLocation();

  // Update the tab title and jump to the top whenever the page changes
  useEffect(() => {
    document.title = `Ivana Lau | ${TITLES[pathname] ?? 'Home'}`;
    window.scrollTo(0, 0);
  }, [pathname]);

  const isSandbox = pathname === '/sandbox';

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/qualifications" element={<Qualifications />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/sandbox" element={<SnailDash />} />
        <Route path="*" element={<Home />} />
      </Routes>
      {!isSandbox && <Footer />}
    </>
  );
}
