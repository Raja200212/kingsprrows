import React from 'react';
import { ArrowRight, ArrowUpRight, BarChart3, Code2, Megaphone, PenTool } from 'lucide-react';
import heroArtwork from '../assets/hero.png';

export default function Hero() {
  const services = [
    { icon: PenTool, label: 'Content', detail: 'That connects' },
    { icon: Megaphone, label: 'Marketing', detail: 'That delivers' },
    { icon: Code2, label: 'Software', detail: 'That solves' },
    { icon: BarChart3, label: 'Growth', detail: 'That matters' }
  ];

  return (
    <section id="hero" className="typography-hero">
      <div className="hero-grain" aria-hidden="true" />
      <div
        className="hero-artwork"
        style={{ backgroundImage: `url(${heroArtwork})` }}
        role="img"
        aria-label="Abstract digital technology artwork"
      />
      <div className="container hero-container">
        <div className="hero-kicker reveal active">
          <span className="hero-kicker-mark" aria-hidden="true" />
          <span>Ideas. Solutions. Impact.</span>
          <span className="hero-location">Dindigul, India</span>
        </div>

        <div className="hero-heading-wrap reveal active">
          <h1 className="hero-heading">
            <span className="hero-line">We create</span>
            <span className="hero-line hero-line-accent">
              <em>digital</em> experiences
            </span>
            <span className="hero-line">
              built to <strong>grow.</strong>
            </span>
          </h1>

          <a href="/contact" className="hero-round-link" aria-label="Start a project">
            <span>Start a</span>
            <span>project</span>
            <ArrowUpRight size={22} strokeWidth={1.8} />
          </a>
        </div>

        <div className="hero-footer reveal active">
          <p className="hero-description">
            Kingsparrow combines content, digital marketing and software development
            to turn ambitious ideas into measurable growth.
          </p>

          <div className="hero-actions">
            <a href="/services" className="btn hero-primary-btn">
              Explore our services
              <ArrowRight size={17} />
            </a>
            <a href="/portfolio" className="btn hero-secondary-btn">
              View our work
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="hero-services" aria-label="Our services">
          {services.map(({ icon: Icon, label, detail }) => (
            <div className="hero-service" key={label}>
              <span className="hero-service-icon">
                <Icon size={18} strokeWidth={1.8} />
              </span>
              <span>
                <strong>{label}</strong>
                <small>{detail}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
