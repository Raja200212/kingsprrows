import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Layout,
  Megaphone,
  Monitor,
  Smartphone,
  Target,
  UserRound,
  Zap
} from 'lucide-react';

const serviceData = {
  website: {
    title: 'Website Development',
    eyebrow: 'Website',
    description: 'Modern, responsive websites that build trust, showcase your brand, and turn visitors into customers.',
    icon: Layout,
    features: ['Responsive website design', 'Business and corporate websites', 'E-commerce websites', 'Landing pages', 'SEO-friendly structure', 'Fast and secure performance'],
    benefits: ['Mobile-friendly experience', 'Better search visibility', 'Professional brand presentation', 'Higher lead conversion']
  },
  'app-development': {
    title: 'App Development',
    eyebrow: 'App Development',
    description: 'High-performance Android and iOS applications designed around your users and business workflows.',
    icon: Smartphone,
    features: ['Android app development', 'iOS app development', 'Cross-platform apps', 'Business applications', 'E-commerce apps', 'API and backend integration'],
    benefits: ['Smooth user experience', 'Secure authentication', 'Scalable architecture', 'Push notification support']
  },
  'windows-software': {
    title: 'Windows Software',
    eyebrow: 'Windows Software',
    description: 'Custom Windows desktop software that automates work, manages data, and improves productivity.',
    icon: Monitor,
    features: ['Custom desktop applications', 'Business management software', 'Billing and invoicing systems', 'Inventory software', 'CRM and ERP tools', 'Local database solutions'],
    benefits: ['Faster daily workflows', 'Offline access', 'Tailored business features', 'Reliable local data management']
  },
  'social-media-management': {
    title: 'Social Media Management',
    eyebrow: 'Social Media Management',
    description: 'Consistent, engaging social media content and account management that grows your audience and brand trust.',
    icon: Megaphone,
    features: ['Content planning', 'Post and reel creation', 'Community management', 'Social media calendar', 'Page optimization', 'Monthly performance reports'],
    benefits: ['Consistent brand presence', 'More audience engagement', 'Improved customer communication', 'Long-term community growth']
  },
  'personal-brand': {
    title: 'Personal Brand',
    eyebrow: 'Personal Brand',
    description: 'A clear and memorable personal identity that helps professionals and founders earn trust and stand out.',
    icon: UserRound,
    features: ['Personal brand strategy', 'Profile and bio optimization', 'Content direction', 'Visual identity', 'Thought-leadership content', 'Reputation positioning'],
    benefits: ['Stronger professional credibility', 'Clearer brand positioning', 'More audience trust', 'Better opportunities']
  },
  advertisement: {
    title: 'Advertisement',
    eyebrow: 'Advertisement',
    description: 'Targeted advertising campaigns that reach the right customers and generate measurable leads and sales.',
    icon: Target,
    features: ['Google Ads', 'Lead generation campaigns', 'Audience targeting', 'Conversion tracking', 'Landing page strategy', 'Campaign optimization'],
    benefits: ['Reach high-intent customers', 'Better campaign control', 'Measurable results', 'Improved return on ad spend']
  },
  promotion: {
    title: 'Promotion',
    eyebrow: 'Promotion',
    description: 'Creative promotion campaigns that increase awareness, engagement, and interest in your brand or offer.',
    icon: Zap,
    features: ['Campaign planning', 'Social promotions', 'Offer and launch campaigns', 'Creative content', 'Audience retargeting', 'Promotion performance tracking'],
    benefits: ['Greater brand visibility', 'Higher campaign engagement', 'More qualified leads', 'Faster offer awareness']
  }
};

export default function ServiceDetail({ serviceKey }) {
  const service = serviceData[serviceKey];
  const Icon = service.icon;

  return (
    <>
      <Helmet>
        <title>{service.title} | KingSparrow</title>
        <meta name="description" content={service.description} />
        <link rel="canonical" href={`https://www.kingsparrows.in/${serviceKey}`} />
      </Helmet>

      <section style={{ padding: '120px 0 80px', minHeight: '80vh' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="badge">{service.eyebrow}</span>
            <h1 style={{ margin: '20px 0 24px' }}>{service.title}</h1>
            <p style={{ maxWidth: '760px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.7 }}>
              {service.description}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '32px' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '12px', display: 'grid', placeItems: 'center', background: 'rgba(184, 144, 71, 0.12)', color: 'var(--primary)', marginBottom: '20px' }}>
                <Icon size={28} />
              </div>
              <h2 style={{ fontSize: '1.45rem', marginBottom: '18px' }}>What We Offer</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {service.features.map((feature) => (
                  <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                    <Check size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card" style={{ padding: '32px' }}>
              <h2 style={{ fontSize: '1.45rem', marginBottom: '18px' }}>Key Benefits</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {service.benefits.map((benefit) => (
                  <li key={benefit} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                    <Check size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '28px' }}>
                Discuss Your Project <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
