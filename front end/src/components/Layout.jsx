import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import FloatingWhatsApp from './FloatingWhatsApp';

export default function Layout({ children }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-clip">
      <ScrollToTop />
      <Navbar />
      <main className={`flex-1 ${isHome ? '' : 'pt-[64px] sm:pt-[74px]'}`}>{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
