import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';
import PortfolioPage from './pages/PortfolioPage';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import SeoServices from './pages/SeoServices';
import SocialMarketing from './pages/SocialMarketing';
import GoogleBusiness from './pages/GoogleBusiness';
import WebDevelopment from './pages/WebDevelopment';
import WhatsappMarketing from './pages/WhatsappMarketing';
import BlogDetail from './pages/BlogDetail';
import CaseStudies from './pages/CaseStudies';
import Industries from './pages/Industries';
import ClientLogin from './pages/ClientLogin';
import ServiceDetail from './pages/ServiceDetail';
import DynamicSeoPage from './pages/DynamicSeoPage';



// Scroll to top on route change & trigger scroll animations
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Initialize intersection observer for scroll reveal elements
    const revealElements = document.querySelectorAll('.reveal');
    const observerOptions = {
      root: null,
      threshold: 0.05,
      rootMargin: '0px 0px -20px 0px'
    };

    const revealCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('active');
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

function MainContent() {
  const { pathname } = useLocation();

  return (
    <main key={pathname} className="page-fade-enter" style={{ flexGrow: 1 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/seo-services" element={<SeoServices />} />
        <Route path="/social-media-marketing" element={<SocialMarketing />} />
        <Route path="/google-business-profile" element={<GoogleBusiness />} />
        <Route path="/web-development" element={<WebDevelopment />} />
        <Route path="/whatsapp-marketing" element={<WhatsappMarketing />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/client-login" element={<ClientLogin />} />
        <Route path="/website" element={<ServiceDetail serviceKey="website" />} />
        <Route path="/app-development" element={<ServiceDetail serviceKey="app-development" />} />
        <Route path="/windows-software" element={<ServiceDetail serviceKey="windows-software" />} />
        <Route path="/social-media-management" element={<ServiceDetail serviceKey="social-media-management" />} />
        <Route path="/personal-brand" element={<ServiceDetail serviceKey="personal-brand" />} />
        <Route path="/advertisement" element={<ServiceDetail serviceKey="advertisement" />} />
        <Route path="/promotion" element={<ServiceDetail serviceKey="promotion" />} />
        <Route path="/:slug" element={<DynamicSeoPage />} />
      </Routes>
    </main>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      
      {/* Liquid Background Blobs */}
      <div className="liquid-blob-container">
        <div className="liquid-blob blob-1"></div>
        <div className="liquid-blob blob-2"></div>
        <div className="liquid-blob blob-3"></div>
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections with Page Animations */}
      <MainContent />

      {/* Professional Footer & Floating WhatsApp Chat Widget */}
      <Footer />
    </Router>
  );
}

export default App;
