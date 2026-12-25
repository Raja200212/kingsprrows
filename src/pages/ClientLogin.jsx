import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LockKeyhole } from 'lucide-react';

export default function ClientLogin() {
  return (
    <section className="container" style={{ padding: '120px 24px', minHeight: '70vh' }}>
      <div className="glass-card" style={{ maxWidth: '620px', margin: '0 auto', padding: '48px', textAlign: 'center' }}>
        <div style={{
          width: '64px',
          height: '64px',
          margin: '0 auto 24px',
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: 'rgba(184, 144, 71, 0.12)',
          color: 'var(--primary)'
        }}>
          <LockKeyhole size={30} />
        </div>

        <h1 style={{ marginBottom: '16px' }}>Client Portal</h1>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '32px' }}>
          Client portal access is provided by our team. Contact us to receive your secure login details or to request help accessing your account.
        </p>

        <Link to="/contact" className="btn btn-primary">
          Request Portal Access <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
