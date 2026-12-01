import { BrowserRouter, Navigate, Routes, Route, useLocation, useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ProductDetailModal from '@/components/ProductDetailModal';
import HomePage from '@/pages/HomePage';
import { ScrollToHash } from '@/lib/seo';

/** Old multi-page URLs (/products, /about, …) now point at a section of the one page. */
function ToSection({ id }: { id: string }) {
  const { search } = useLocation();
  return <Navigate to={{ pathname: '/', search, hash: `#${id}` }} replace />;
}

/** Old product URLs (/products/:id) open that product's details on the one page. */
function ToProduct() {
  const { id = '' } = useParams<{ id: string }>();
  return <Navigate to={{ pathname: '/', search: `?product=${encodeURIComponent(id)}`, hash: '#products' }} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ToSection id="products" />} />
            <Route path="/services" element={<ToSection id="products" />} />
            <Route path="/products/:id" element={<ToProduct />} />
            <Route path="/about" element={<ToSection id="about" />} />
            <Route path="/contact" element={<ToSection id="contact" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <ProductDetailModal />
      </div>
    </BrowserRouter>
  );
}
