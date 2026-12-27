import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronDown, Phone, MapPin, Layout, Smartphone, Monitor, Megaphone, UserRound, Target, Zap, Calculator, Search, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.webp';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const handleClose = () => setMoreOpen(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [moreOpen]);

  useEffect(() => {
    if (!servicesOpen) return;
    const handleClose = () => setServicesOpen(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [servicesOpen]);

  useEffect(() => {
    if (!pricingOpen) return;
    const handleClose = () => setPricingOpen(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [pricingOpen]);

  return (
    <header className={scrolled ? 'header-scrolled' : ''} style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.96)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(13, 34, 64, 0.08)',
      transition: 'all 0.3s ease',
    }}>
      <div className="top-contact-bar">
        <div className="container header-container top-contact-content">
          <a href="tel:+918903959381" className="top-contact-item">
            <Phone size={15} />
            <span>8903959381</span>
          </a>
          <span className="top-contact-item top-location">
            <MapPin size={15} />
            <span>Dindigul</span>
          </span>
        </div>
      </div>

      <div className="container header-container header-main-bar" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: scrolled ? '8px' : '24px',
        paddingBottom: scrolled ? '8px' : '24px'
      }}>
        {/* Logo */}
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          textDecoration: 'none',
          gap: '10px'
        }}>
          <img src={logoImg} alt="KingSparrow Logo" className="header-logo" fetchPriority="high" loading="eager" width="42" height="42" />
          <span style={{
            fontSize: '1.3rem',
            fontWeight: 800,
            fontFamily: 'var(--heading)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center'
          }}>
            King<span className="text-gradient-purple">Sparrow</span>
          </span>
        </Link>

        <nav style={{
          display: 'none',
          gap: '24px',
          alignItems: 'center'
        }} className="desktop-nav">
          <Link to="/about" style={linkStyle}>About Us</Link>
          <div
            style={{ position: 'relative' }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPricingOpen(false);
                setServicesOpen(!servicesOpen);
              }}
              style={{
                ...linkStyle,
                background: 'none',
                border: 'none',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              Services <ChevronDown size={14} style={{ transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
            </button>

            {servicesOpen && (
              <div className="services-dropdown">
                <div className="services-dropdown-column">
                  <Link to="/website" onClick={() => setServicesOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Layout size={22} /></span>
                    <span>
                      <strong>Website</strong>
                      <small>Modern, responsive websites</small>
                    </span>
                  </Link>
                  <Link to="/app-development" onClick={() => setServicesOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Smartphone size={22} /></span>
                    <span>
                      <strong>App Development</strong>
                      <small>Android and iOS applications</small>
                    </span>
                  </Link>
                  <Link to="/windows-software" onClick={() => setServicesOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Monitor size={22} /></span>
                    <span>
                      <strong>Windows Software</strong>
                      <small>Custom desktop software</small>
                    </span>
                  </Link>
                </div>

                <div className="services-dropdown-column">
                  <Link to="/social-media-management" onClick={() => setServicesOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Megaphone size={22} /></span>
                    <span>
                      <strong>Social Media Management</strong>
                      <small>Grow and manage your social presence</small>
                    </span>
                  </Link>
                  <Link to="/personal-brand" onClick={() => setServicesOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><UserRound size={22} /></span>
                    <span>
                      <strong>Personal Brand</strong>
                      <small>Build a memorable personal identity</small>
                    </span>
                  </Link>
                  <Link to="/advertisement" onClick={() => setServicesOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Target size={22} /></span>
                    <span>
                      <strong>Advertisement</strong>
                      <small>Reach customers with targeted ads</small>
                    </span>
                  </Link>
                  <Link to="/promotion" onClick={() => setServicesOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Zap size={22} /></span>
                    <span>
                      <strong>Promotion</strong>
                      <small>Boost campaigns and brand visibility</small>
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setServicesOpen(false);
                setPricingOpen(!pricingOpen);
              }}
              style={{
                ...linkStyle,
                background: 'none',
                border: 'none',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              Pricing <ChevronDown size={14} style={{ transform: pricingOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
            </button>

            {pricingOpen && (
              <div className="services-dropdown pricing-dropdown">
                <div className="services-dropdown-column">
                  <Link to="/pricing" onClick={() => setPricingOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Layout size={22} /></span>
                    <span>
                      <strong>Website Development</strong>
                      <small>Starting from ₹2,500</small>
                    </span>
                  </Link>
                  <Link to="/pricing" onClick={() => setPricingOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Search size={22} /></span>
                    <span>
                      <strong>SEO Packages</strong>
                      <small>Starting from ₹7,000 / month</small>
                    </span>
                  </Link>
                </div>

                <div className="services-dropdown-column">
                  <Link to="/pricing" onClick={() => setPricingOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Target size={22} /></span>
                    <span>
                      <strong>Paid Ads Management</strong>
                      <small>Starting from ₹3,000</small>
                    </span>
                  </Link>
                  <Link to="/pricing" onClick={() => setPricingOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Palette size={22} /></span>
                    <span>
                      <strong>Creative &amp; Content</strong>
                      <small>Starting from ₹500</small>
                    </span>
                  </Link>
                  <Link to="/pricing" onClick={() => setPricingOpen(false)} className="service-dropdown-item">
                    <span className="service-dropdown-icon"><Calculator size={22} /></span>
                    <span>
                      <strong>Custom Software</strong>
                      <small>Request a custom quote</small>
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link to="/client-login" style={linkStyle}>Client</Link>

          {/* More Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={(e) => { e.stopPropagation(); setMoreOpen(!moreOpen); }}
              style={{
                ...linkStyle,
                background: 'none',
                border: 'none',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              Resources <ChevronDown size={14} style={{ transform: moreOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
            </button>

            {moreOpen && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '12px',
                background: 'rgba(255, 255, 255, 0.98)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(13, 34, 64, 0.08)',
                boxShadow: '0 10px 25px rgba(13, 34, 64, 0.08)',
                borderRadius: '12px',
                padding: '12px 0',
                display: 'flex',
                flexDirection: 'column',
                minWidth: '160px',
                zIndex: 10
              }}>
                <Link to="/case-studies" onClick={() => setMoreOpen(false)} className="dropdown-link">Case Studies</Link>
                <Link to="/industries" onClick={() => setMoreOpen(false)} className="dropdown-link">Industries</Link>
                <Link to="/blog" onClick={() => setMoreOpen(false)} className="dropdown-link">Blog</Link>
              </div>
            )}
          </div>

          <Link to="/contact" className="btn btn-primary" style={{ padding: '8.5px 22px', fontSize: '0.9rem', fontWeight: '700', background: 'var(--button-bg)' }}>
            Book Strategy Call <ArrowRight size={14} />
          </Link>
        </nav>

        <div className="mobile-nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'block'
            }}
            className="mobile-toggle-btn"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="mobile-nav-drawer" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          maxHeight: 'calc(100vh - 96px)',
          overflowY: 'auto',
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(13, 34, 64, 0.08)',
          boxShadow: '0 15px 30px rgba(13, 34, 64, 0.08)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          zIndex: 99
        }}>
          <Link to="/about" onClick={() => setIsOpen(false)} style={mobileLinkStyle}>About Us</Link>
          <Link to="/services" onClick={() => setIsOpen(false)} style={mobileLinkStyle}>Services</Link>
          <Link to="/case-studies" onClick={() => setIsOpen(false)} style={mobileLinkStyle}>Case Studies</Link>
          <Link to="/industries" onClick={() => setIsOpen(false)} style={mobileLinkStyle}>Industries</Link>
          <Link to="/pricing" onClick={() => setIsOpen(false)} style={mobileLinkStyle}>Pricing</Link>
          <Link to="/client-login" onClick={() => setIsOpen(false)} style={mobileLinkStyle}>Client Login</Link>
          <Link to="/blog" onClick={() => setIsOpen(false)} style={mobileLinkStyle}>Blog</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="btn btn-primary" style={{ width: '100%', background: 'var(--button-bg)' }}>
            Book Strategy Call <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* Embed media query styles since we are using inline style styling */}
      <style>{`
        .desktop-nav {
          display: none !important;
          gap: 24px;
        }
        .mobile-toggle-btn {
          display: block !important;
        }
        .header-logo {
          height: 42px;
          width: auto;
          object-fit: contain;
          transition: height 0.3s ease;
        }
        .header-container {
          max-width: none;
          padding-left: 16px;
          padding-right: 16px;
        }
        @media (max-width: 1199px) {
          .header-main-bar {
            padding-top: 12px !important;
            padding-bottom: 12px !important;
          }
          .header-scrolled .header-main-bar {
            padding-top: 8px !important;
            padding-bottom: 8px !important;
          }
        }
        .top-contact-bar {
          background: var(--primary);
          color: #fff;
        }
        .top-contact-content {
          min-height: 36px;
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 24px;
        }
        .top-location {
          margin-left: auto;
        }
        .top-contact-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #fff;
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 600;
          white-space: nowrap;
        }
        .header-scrolled .header-logo {
          height: 36px;
        }
        .dropdown-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          padding: 8px 20px;
          transition: all 0.2s ease;
          cursor: pointer;
          display: block;
          text-align: left;
        }
        .dropdown-link:hover {
          background: rgba(184, 144, 71, 0.08);
          color: var(--primary);
        }
        .services-dropdown {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          margin-top: 12px;
          min-width: 720px;
          padding: 12px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(13, 34, 64, 0.08);
          box-shadow: 0 10px 25px rgba(13, 34, 64, 0.08);
          border-radius: 12px;
          z-index: 10;
        }
        .services-dropdown-column {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .pricing-dropdown {
          min-width: 620px;
        }
        .service-dropdown-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 8px;
          color: var(--text-primary);
          text-decoration: none;
          transition: background 0.2s ease;
        }
        .service-dropdown-item:hover {
          background: rgba(184, 144, 71, 0.08);
        }
        .service-dropdown-item strong,
        .service-dropdown-item small {
          display: block;
          white-space: nowrap;
        }
        .service-dropdown-item strong {
          font-size: 1rem;
          font-weight: 700;
        }
        .service-dropdown-item small {
          margin-top: 2px;
          color: var(--text-secondary);
          font-size: 0.82rem;
        }
        .service-dropdown-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(184, 144, 71, 0.12);
          color: var(--primary);
        }
        .desktop-nav a, .desktop-nav button {
          transition: color 0.2s ease;
          white-space: nowrap;
        }
        .desktop-nav a:hover, .desktop-nav button:hover {
          color: var(--primary) !important;
        }
        @media (min-width: 1200px) {
          .header-container {
            max-width: none;
            padding-left: 64px;
            padding-right: 64px;
          }
          .desktop-nav {
            display: flex !important;
          }
          .mobile-nav-actions {
            display: none !important;
          }
          .header-logo {
            height: 64px;
          }
          .header-scrolled .header-logo {
            height: 46px;
          }
        }
      `}</style>
    </header>
  );
}

const linkStyle = {
  color: 'var(--text-primary)',
  textDecoration: 'none',
  fontSize: '1.2rem',
  fontWeight: '700',
  transition: 'color 0.2s ease',
  cursor: 'pointer',
};

const mobileLinkStyle = {
  color: 'var(--text-primary)',
  textDecoration: 'none',
  fontSize: '1.1rem',
  fontWeight: '600',
  padding: '8px 0',
  borderBottom: '1px solid rgba(184, 144, 71, 0.1)'
};
