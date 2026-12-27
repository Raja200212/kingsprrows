import React, { useState } from 'react';
import { Zap, ChevronRight, Mail, Phone, MapPin, Globe, ChevronDown, ChevronUp } from 'lucide-react';
import logoImg from '../assets/logo.webp';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [showDirectory, setShowDirectory] = useState(false);

  return (
    <footer id="contact" style={{
      background: 'var(--footer-bg)',
      borderTop: '1px solid rgba(184, 144, 71, 0.15)',
      padding: '60px 0 30px 0',
      position: 'relative'
    }}>
      <div className="container footer-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '40px',
        textAlign: 'left',
        marginBottom: '40px'
      }}>
        
        {/* Col 1: About */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
            color: '#ffffff',
            fontFamily: 'var(--heading)',
            fontWeight: 800,
            fontSize: '1.3rem'
          }}>
          <img src={logoImg} alt="KingSparrow Emblem" loading="lazy" width="44" height="44" style={{
            height: '44px',
            width: '44px',
            objectFit: 'cover',
            borderRadius: '6px',
            background: '#ffffff',
            padding: '4px'
          }} />
          <span>KingSparrow</span>
          </Link>
          <p style={{ fontSize: '0.85rem', color: '#ffffff' }}>
            Empowering modern businesses with high-converting SEO marketing campaigns, WhatsApp broadcast software, and custom desktop and mobile-responsive website portals.
          </p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
            <a href="https://facebook.com/kingsparrows" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
              <FacebookIcon size={16} />
            </a>
            <a href="https://www.instagram.com/kingsparrow_official/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
              <InstagramIcon size={16} />
            </a>
            <a href="https://twitter.com/kingsparrows" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <TwitterIcon size={16} />
            </a>
            <a href="https://www.linkedin.com/in/king-sparrows-a167a5426/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <LinkedinIcon size={16} />
            </a>
          </div>
        </div>

        {/* Col 2: Services Quick Links */}
        <div>
          <h4 style={{ fontSize: '1rem', color: 'var(--footer-heading)', marginBottom: '16px' }}>Services</h4>
          <ul style={listStyle}>
            <li><Link to="/seo-services" style={linkStyle}><ChevronRight size={12} /> Search Engine Optimization</Link></li>
            <li><Link to="/social-media-marketing" style={linkStyle}><ChevronRight size={12} /> Social Media Marketing</Link></li>
            <li><Link to="/google-business-profile" style={linkStyle}><ChevronRight size={12} /> Google My Business SEO</Link></li>
            <li><Link to="/services" style={linkStyle}><ChevronRight size={12} /> Lead Gen Campaigns</Link></li>
          </ul>
        </div>

        {/* Col 3: Core Tools */}
        <div>
          <h4 style={{ fontSize: '1rem', color: 'var(--footer-heading)', marginBottom: '16px' }}>Specialist Products</h4>
          <ul style={listStyle}>
            <li><Link to="/whatsapp-marketing" style={linkStyle}><ChevronRight size={12} /> WhatsApp Broadcaster</Link></li>
            <li><Link to="/services" style={linkStyle}><ChevronRight size={12} /> Email ROI Planner</Link></li>
            <li><Link to="/pricing" style={linkStyle}><ChevronRight size={12} /> Live Budget Estimator</Link></li>
            <li><Link to="/web-development" style={linkStyle}><ChevronRight size={12} /> React Web Applications</Link></li>
            <li><Link to="/pricing" style={linkStyle}><ChevronRight size={12} /> Pricing Plans</Link></li>
          </ul>
        </div>

        {/* Col 4: Contact */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 style={{ fontSize: '1rem', color: 'var(--footer-heading)', marginBottom: '4px' }}>Get In Touch</h4>
          <div style={contactItemStyle}><Mail size={14} style={{ color: 'var(--primary)' }} /> <span>contact.kingsparrow@gmail.com</span></div>
          <div style={contactItemStyle}><MapPin size={14} style={{ color: '#ef4444' }} /> <span>Dindigul Bypass Road, Tamil Nadu, India</span></div>
          <div style={contactItemStyle}><Globe size={14} style={{ color: '#ffffff' }} /> <span>www.kingsparrows.in</span></div>
        </div>

      </div>

      {/* Collapsible Site Directory for SEO */}
      <div className="container" style={{
        borderTop: '1px solid rgba(184, 144, 71, 0.12)',
        paddingTop: '20px',
        paddingBottom: '10px',
        marginTop: '20px',
        textAlign: 'left'
      }}>
        <button 
          type="button"
          onClick={() => setShowDirectory(!showDirectory)}
          style={{
            background: 'transparent',
            border: 'none',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            padding: '10px 0',
            color: 'var(--footer-heading)',
            outline: 'none'
          }}
        >
          <span style={{ fontSize: '0.9rem', fontWeight: '800', letterSpacing: '0.03em', textTransform: 'uppercase', color: 'var(--footer-heading)' }}>
            Our Network & Solutions Directory
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: '#ffffff', fontWeight: '750' }}>
            {showDirectory ? 'Hide Directory' : 'Show Directory'}
            {showDirectory ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </button>

        <div style={{
          display: showDirectory ? 'block' : 'none',
          marginTop: '20px'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            paddingBottom: '20px'
          }}>
            <div>
              <h5 style={dirHeaderStyle}>Dindigul Services</h5>
              <ul style={dirListStyle}>
                <li><Link to="/digital-marketing-company-dindigul" style={dirLinkStyle}>Digital Marketing Dindigul</Link></li>
                <li><Link to="/seo-company-dindigul" style={dirLinkStyle}>SEO Company Dindigul</Link></li>
                <li><Link to="/google-ads-agency-dindigul" style={dirLinkStyle}>Google Ads Agency Dindigul</Link></li>
                <li><Link to="/web-development-company-dindigul" style={dirLinkStyle}>Web Development Dindigul</Link></li>
                <li><Link to="/software-development-company-dindigul" style={dirLinkStyle}>Software Company Dindigul</Link></li>
              </ul>
            </div>
            <div>
              <h5 style={dirHeaderStyle}>Regional Offices</h5>
              <ul style={dirListStyle}>
                <li><Link to="/digital-marketing-company-madurai" style={dirLinkStyle}>Digital Marketing Madurai</Link></li>
                <li><Link to="/seo-company-madurai" style={dirLinkStyle}>SEO Services Madurai</Link></li>
                <li><Link to="/digital-marketing-company-karur" style={dirLinkStyle}>Digital Marketing Karur</Link></li>
                <li><Link to="/seo-company-karur" style={dirLinkStyle}>SEO Services Karur</Link></li>
                <li><Link to="/digital-marketing-company-trichy" style={dirLinkStyle}>Digital Marketing Trichy</Link></li>
                <li><Link to="/seo-company-trichy" style={dirLinkStyle}>SEO Services Trichy</Link></li>
              </ul>
            </div>
            <div>
              <h5 style={dirHeaderStyle}>Industry Solutions</h5>
              <ul style={dirListStyle}>
                <li><Link to="/digital-marketing-healthcare" style={dirLinkStyle}>Healthcare Marketing</Link></li>
                <li><Link to="/digital-marketing-real-estate" style={dirLinkStyle}>Real Estate Marketing</Link></li>
                <li><Link to="/digital-marketing-construction" style={dirLinkStyle}>Construction Marketing</Link></li>
                <li><Link to="/digital-marketing-schools" style={dirLinkStyle}>Schools & Colleges</Link></li>
                <li><Link to="/digital-marketing-doctors" style={dirLinkStyle}>Branding for Doctors</Link></li>
              </ul>
            </div>
            <div>
              <h5 style={dirHeaderStyle}>Custom Software</h5>
              <ul style={dirListStyle}>
                <li><Link to="/crm-software-development" style={dirLinkStyle}>CRM Systems Development</Link></li>
                <li><Link to="/erp-software-development" style={dirLinkStyle}>ERP Software Dev</Link></li>
                <li><Link to="/construction-management-software" style={dirLinkStyle}>Construction Management</Link></li>
                <li><Link to="/hospital-management-software" style={dirLinkStyle}>Hospital Software HMS</Link></li>
                <li><Link to="/inventory-management-software" style={dirLinkStyle}>Inventory Stock Control</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container footer-bottom" style={{
        borderTop: '1px solid rgba(184, 144, 71, 0.15)',
        paddingTop: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <p style={{ fontSize: '0.8rem', color: '#ffffff' }}>
          © {new Date().getFullYear()} KingSparrow Technologies. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#" style={{ fontSize: '0.8rem', color: '#ffffff', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ fontSize: '0.8rem', color: '#ffffff', textDecoration: 'none' }}>Terms of Service</a>
        </div>
      </div>

      {/* Floating contact actions */}
      <div className="floating-contact-actions" style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <a
          href="https://wa.me/918903959381?text=Hi%20KingSparrow,%20I%27d%20like%20to%20know%20more%20about%20your%20services."
          target="_blank"
          rel="noopener noreferrer"
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: '#25d366',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 30px rgba(37, 211, 102, 0.4)',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            textDecoration: 'none'
          }}
          className="contact-float-btn"
          aria-label="Chat with KingSparrow on WhatsApp"
        >
          <WhatsAppIcon size={26} />
        </a>

        <a
          href="tel:+918903959381"
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'var(--button-bg)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 30px rgba(184, 144, 71, 0.4)',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            textDecoration: 'none'
          }}
          className="contact-float-btn"
          aria-label="Call KingSparrow"
        >
          <Phone size={26} />
        </a>
      </div>

      {/* Embed responsive media styles */}
      <style>{`
        .footer-grid {
          display: grid !important;
          grid-template-columns: repeat(4, 1fr) !important;
        }

        .footer-bottom {
          display: flex !important;
        }
        .contact-float-btn:hover {
          transform: scale(1.1);
        }
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(13, 34, 64, 0.05);
          color: var(--text-primary) !important;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(13, 34, 64, 0.08);
        }
        .social-link:hover {
          background: var(--primary);
          color: #ffffff !important;
          transform: translateY(-3px);
          box-shadow: 0 6px 16px rgba(184, 144, 71, 0.3);
          border-color: var(--primary);
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 968px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 580px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .floating-contact-actions {
            bottom: 16px !important;
            right: 16px !important;
            gap: 10px !important;
          }
          .contact-float-btn {
            width: 48px !important;
            height: 48px !important;
          }
        }
      `}</style>
    </footer>
  );
}

const listStyle = {
  listStyle: 'none',
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '10px'
};

const linkStyle = {
  color: '#ffffff',
  textDecoration: 'none',
  fontSize: '0.85rem',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  transition: 'color 0.2s'
};

const contactItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  fontSize: '0.85rem',
  color: '#ffffff'
};

const dirHeaderStyle = {
  fontSize: '0.8rem',
  fontWeight: '700',
  color: '#ffffff',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '12px'
};

const dirListStyle = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px'
};

const dirLinkStyle = {
  fontSize: '0.78rem',
  color: '#ffffff',
  textDecoration: 'none',
  transition: 'color 0.2s',
  display: 'inline-block'
};

// Custom SVG Icons for Social Links to bypass older Lucide package limitations
const FacebookIcon = ({ size = 16, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 16, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = ({ size = 16, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ size = 16, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.2 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.5 68.9 26.7 106.1 26.7h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-156.9zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 4-6.5 4.5-12 1.5-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}
