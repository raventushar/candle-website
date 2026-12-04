import { useCallback, useState } from 'react';
import Header, { type Page } from './components/Header';
import Footer from './components/Footer';
import FloatingCTAs from './components/FloatingCTAs';
import Home from './pages/Home';
import Candles from './pages/Candles';
import Gifting from './pages/Gifting';
import Bulk from './pages/Bulk';
import About from './pages/About';
import Care from './pages/Care';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  const navigate = useCallback((next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      <Header current={page} onNavigate={navigate} />
      <main key={page} className="pt-16 md:pt-20">
        {page === 'home' && <Home onNavigate={navigate} />}
        {page === 'candles' && <Candles />}
        {page === 'gifting' && <Gifting />}
        {page === 'bulk' && <Bulk />}
        {page === 'about' && <About />}
        {page === 'care' && <Care />}
      </main>
      <Footer onNavigate={navigate} />
      <FloatingCTAs />
    </div>
  );
}
