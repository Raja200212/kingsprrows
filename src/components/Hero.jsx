import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Handshake,
  Lightbulb,
  Rocket
} from 'lucide-react';
import heroLogoImg from '../assets/hero-logo.jpeg';
import heroArtwork from '../assets/digital-marketing-hero.jpg';
import heroSliderImg from '../assets/hero-slider.png';

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const stats = [
    { icon: BarChart3, value: '100+', label: 'Happy Clients' },
    { icon: Lightbulb, value: '500+', label: 'Projects Delivered' },
    { icon: Handshake, value: '98%', label: 'Client Satisfaction' },
    { icon: Rocket, value: 'Grow Faster', label: 'With KingSparrow' }
  ];

  const slides = [
    {
      type: 'banner',
      image: heroSliderImg,
      alt: 'Grow Your Business with KingSparrow'
    },
    {
      type: 'content',
      kicker: 'Your Growth Partner',
      title: 'Ideas. Solutions.',
      accent: 'Impact.',
      description: 'Digital Marketing, Software Development & Business Growth.',
      image: heroLogoImg,
      imageClass: 'hero-full-logo-artwork'
    },
    {
      type: 'content',
      kicker: 'Digital Growth, Real Results',
      title: 'Marketing That',
      accent: 'Delivers.',
      description: 'SEO, paid ads, social media and growth strategies built around your goals.',
      image: heroArtwork,
      imageClass: 'hero-secondary-artwork'
    }
  ];

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activeSlide, isPaused, slides.length]);

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section id="hero" className="typography-hero">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-container">
        <div
          className="hero-slider"
          aria-live="polite"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="hero-slider-track">
            {slides.map((slide, index) => (
              <div
                key={slide.type === 'banner' ? slide.alt : slide.title}
                className={`hero-slide hero-slide--${slide.type} ${activeSlide === index ? 'active' : ''}`}
                aria-hidden={activeSlide !== index}
              >
                {slide.type === 'banner' ? (
                  <img src={slide.image} alt={slide.alt} className="hero-slider-banner" />
                ) : (
                  <div className="container">
                    <div className="hero-main-grid">
                      <div className="hero-copy">
                        <div className="hero-kicker">
                          <span className="hero-kicker-mark" aria-hidden="true" />
                          <span>{slide.kicker}</span>
                        </div>

                        <h1 className="hero-heading">
                          {slide.title}
                          <span>{slide.accent}</span>
                        </h1>

                        <p className="hero-description">{slide.description}</p>

                        <div className="hero-actions">
                          <Link to="/contact" className="btn hero-primary-btn">
                            Book a Strategy Call
                            <ArrowRight size={17} />
                          </Link>
                          <Link to="/services" className="btn hero-secondary-btn">
                            Explore Our Services
                            <ArrowUpRight size={17} />
                          </Link>
                        </div>
                      </div>

                      <div className="hero-visual" aria-hidden="true">
                        <div className="hero-visual-glow" />
                        <img src={slide.image} alt="" className={slide.imageClass} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="container">
            <div className="hero-slider-controls">
              <button
                type="button"
                className="hero-slider-arrow hero-slider-prev"
                onClick={showPrevious}
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="hero-slider-dots" aria-label="Choose hero slide">
                {slides.map((slide, index) => (
                  <button
                    type="button"
                    key={slide.type === 'banner' ? slide.alt : slide.title}
                    className={activeSlide === index ? 'active' : ''}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                    aria-current={activeSlide === index ? 'true' : undefined}
                  />
                ))}
              </div>

              <button
                type="button"
                className="hero-slider-arrow hero-slider-next"
                onClick={showNext}
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="hero-stats" aria-label="KingSparrow achievements">
            {stats.map(({ icon: Icon, value, label }) => (
              <div className="hero-stat" key={label}>
                <span className="hero-stat-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </span>
                <span>
                  <strong>{value}</strong>
                  <small>{label}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
