"use client";

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Script from 'next/script';

const AgrictrmHomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Background slideshow images
  const slideshowImages = [
    "https://www.agiboo.com/wp-content/uploads/2020/03/coffee-beanss.jpg",
    "https://www.agiboo.com/wp-content/uploads/2020/03/Green-coffee-blend.jpg",
    "https://www.agiboo.com/wp-content/uploads/2020/02/home-allpage-1.jpg",
    "https://www.agiboo.com/wp-content/uploads/2020/09/Man-met-suikerbiet.jpg"
  ];

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Real-time risk management: what does it really mean (for the commodity trader)?",
      date: "May 8, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/quang-nguyen-vinh-JmBiOr2foXI-unsplash-300x200.jpg",
      link: "https://www.agiboo.com/real-time-risk-management/"
    },
    {
      id: 2,
      title: "How (proper) Mark to Market-functionality changes the way you manage soft commodity risk",
      date: "May 1, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/carlos-felipe-ramirez-mesa-Ni7Cfu8AIMI-unsplash-300x200.jpg",
      link: "https://www.agiboo.com/how-proper-mark-to-market-functionality-changes-the-way-you-manage-soft-commodity-risk/"
    },
    {
      id: 3,
      title: "An Agricultural CTRM is not the same as an Energy CTRM– and why that matters",
      date: "April 8, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/getty-images-17RKft4BeFM-unsplash-300x199.jpg",
      link: "https://www.agiboo.com/an-agricultural-ctrm-is-not-the-same-as-an-energy-ctrm-and-why-that-matters/"
    },
    {
      id: 4,
      title: "Mark to Market in AgriCTRM: accessing your P&L with ease and precision",
      date: "February 15, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2025/11/getty-images-DMMLVzbWSwk-unsplash-300x200.jpg",
      link: "https://www.agiboo.com/mark-to-market-in-agiblocks-accessing-your-pl-with-ease-and-precision/"
    },
    {
      id: 5,
      title: "Solving commodity trade challenges with AgriCTRM Add-ons (1): Sampling",
      date: "January 31, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2025/11/coffee-plant-sampling-300x200.jpg",
      link: "https://www.agiboo.com/solving-commodity-trade-challenges-with-agiblocks-add-ons-1-sampling/"
    },
    {
      id: 6,
      title: "Unlock the full potential of AgriCTRM by tuning our software to your business needs with AgriCTRM add-ons, our optional features",
      date: "January 18, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2025/11/cacao-beans-300x200.jpg",
      link: "https://www.agiboo.com/unlock-the-full-potential-of-agiblocks-by-tuning-our-software-to-your-business-needs-with-agiboo-add-ons-our-optional-features/"
    }
  ];

  // Case studies data
  const caseStudies = [
    {
      id: 1,
      title: "Acalpo & AgriCTRM – efficiency gains and improved logistics",
      company: "Acalpo",
      image: "https://www.agiboo.com/wp-content/uploads/2022/11/Schermafbeelding-2022-11-08-om-14.03.40-300x216.png",
      link: "https://www.agiboo.com/acalpo-agiblocks-efficiency-gains-and-improved-logistics/"
    },
    {
      id: 2,
      title: "Carfax Commodities implements AgriCTRM – Case Study",
      company: "Carfax Commodities",
      image: "https://www.agiboo.com/wp-content/uploads/2022/08/doan-tuan-3QFQOxGCVmE-unsplash-300x200.jpg",
      link: "https://www.agiboo.com/carfax-commodities-implements-agiblocks/"
    },
    {
      id: 3,
      title: "Albrecht & Dill Trading supports AgriCTRM – Case Study",
      company: "Albrecht & Dill",
      image: "https://www.agiboo.com/wp-content/uploads/2021/06/Carlos-van-AD-300x212.jpg",
      link: "https://www.agiboo.com/albrecht-dill-trading-supports-agiblocks/"
    }
  ];

  // YouTube tutorials
  const tutorials = [
    { id: 1, videoId: "pIS9Y-Q5QAI", title: "AgriCTRM Tutorials - Episode 1.5 Position Management and Mark to Market" },
    { id: 2, videoId: "J9FENfT5L-U", title: "AgriCTRM Tutorials - Episode 2.1 Logistics, Purchase and Sales Allocations" },
    { id: 3, videoId: "tpBLvp7_Zmc", title: "AgriCTRM Tutorials - Episode 2.2: Delivery Execution" }
  ];

  // Commodities
  const commodities = [
    { id: 1, name: "Sugar", image: "https://www.agiboo.com/wp-content/uploads/2021/08/victoria-priessnitz-IPuuhSmsFIc-unsplash-1024x683.jpg", link: "https://www.agiboo.com/full-article-specialized-commodities-episode-1-sugar/" },
    { id: 2, name: "Cocoa", image: "https://www.agiboo.com/wp-content/uploads/2021/06/fresh-cocoa-pods-hand-1024x683.jpg", link: "https://www.agiboo.com/full-article-specialized-commodities-episode-2-cocoa/" },
    { id: 3, name: "Coffee", image: "https://www.agiboo.com/wp-content/uploads/2021/07/katya-austin-Adg9B8NTxj0-unsplash-1024x683.jpg", link: "https://www.agiboo.com/full-article-specialized-commodities-episode-3-coffee/" },
    { id: 4, name: "Grains", image: "https://www.agiboo.com/wp-content/uploads/2021/08/paz-arando-zwZusrYAGoM-unsplash-1024x678.jpg", link: "https://www.agiboo.com/full-article-specialized-commodities-episode-4-grains/" }
  ];

  // Auto-rotate slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideshowImages.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [slideshowImages.length]);

  return (
    <>
      <Head>
        <title>AGRICTRM - Commodity Trade and Risk Management Software Solution</title>
        <meta name="description" content="AGRICTRM is the first Commodity Trade and Risk Management software solution that really simplifies the daily practices of commodity trade professionals. Designed by traders, for traders." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: white;
          color: #282828;
        }

        .site-wrapper {
          overflow-x: hidden;
        }

        /* Hero Section with Slideshow */
        .hero-section {
          position: relative;
          width: 100%;
          min-height: 600px;
          overflow: hidden;
        }

        .slideshow-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        .slideshow-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
        }

        .slideshow-slide.active {
          opacity: 1;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          padding: 120px 40px 80px;
          max-width: 1200px;
          margin: 0 auto;
          color: white;
        }

        .hero-tagline {
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }

        .hero-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .hero-title span {
          color: #ff910f;
        }

        .hero-description {
          font-size: 1.1rem;
          line-height: 1.6;
          max-width: 600px;
          margin-bottom: 30px;
          color: rgba(255, 255, 255, 0.9);
        }

        .demo-button {
          display: inline-flex;
          align-items: center;
          background: #ff910f;
          color: white;
          padding: 12px 28px;
          border-radius: 4px;
          text-decoration: none;
          font-weight: 600;
          transition: background 0.3s;
        }

        .demo-button:hover {
          background: #e07e0a;
        }

        /* Section Styles */
        .section {
          padding: 80px 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 700;
          color: #282828;
          margin-bottom: 20px;
        }

        .section-title span {
          color: #ff910f;
        }

        .section-subtitle {
          font-size: 1rem;
          color: #666;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        /* Feature Cards */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .feature-card {
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 30px;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .feature-icon {
          margin-bottom: 20px;
        }

        .feature-icon svg {
          width: 50px;
          height: 50px;
        }

        .feature-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: #282828;
          margin-bottom: 10px;
        }

        .feature-description {
          font-size: 0.9rem;
          color: #666;
          line-height: 1.6;
        }

        /* Stats Row */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin: 40px 0;
        }

        .stat-item {
          text-align: center;
          padding: 20px;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #ff910f;
        }

        .stat-label {
          font-size: 0.85rem;
          color: #666;
          margin-top: 5px;
        }

        /* Blog Grid */
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }

        .blog-card {
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .blog-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .blog-content {
          padding: 20px;
        }

        .blog-date {
          font-size: 0.8rem;
          color: #999;
          margin-bottom: 10px;
        }

        .blog-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #282828;
          margin-bottom: 15px;
          line-height: 1.4;
        }

        .blog-link {
          color: #ff910f;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .blog-link i {
          margin-left: 5px;
          transition: transform 0.3s;
        }

        .blog-link:hover i {
          transform: translateX(5px);
        }

        /* Commodities Grid */
        .commodities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .commodity-card {
          text-align: center;
        }

        .commodity-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 15px;
        }

        .commodity-name {
          font-size: 1.2rem;
          font-weight: 600;
          color: #282828;
        }

        .commodity-link {
          color: #ff910f;
          text-decoration: none;
          font-size: 0.9rem;
        }

        /* Tutorials Grid */
        .tutorials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .tutorial-card {
          background: #f5f5f5;
          border-radius: 8px;
          overflow: hidden;
        }

        .tutorial-iframe {
          width: 100%;
          height: 200px;
          border: none;
        }

        /* CTA Section */
        .cta-section {
          background: #1a1a1a;
          padding: 60px 20px;
          text-align: center;
          color: white;
        }

        .cta-title {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .cta-title span {
          color: #ff910f;
        }

        .cta-subtitle {
          font-size: 1rem;
          color: #ccc;
          margin-bottom: 30px;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          background: #ff910f;
          color: white;
          padding: 12px 28px;
          border-radius: 4px;
          text-decoration: none;
          font-weight: 600;
          margin: 0 10px;
          transition: background 0.3s;
        }

        .cta-button-outline {
          background: transparent;
          border: 2px solid #ff910f;
        }

        .cta-button-outline:hover {
          background: #ff910f;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hero-content {
            padding: 100px 20px 60px;
          }
          .stats-row {
            grid-template-columns: repeat(2, 1fr);
          }
          .blog-grid {
            grid-template-columns: 1fr;
          }
          .commodities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .tutorials-grid {
            grid-template-columns: 1fr;
          }
          .cta-button {
            margin: 10px;
          }
        }
      `}</style>

      <div className="site-wrapper">
        {/* Hero Section with Slideshow */}
        <section className="hero-section">
          <div className="slideshow-container">
            {slideshowImages.map((img, index) => (
              <div
                key={index}
                className={`slideshow-slide ${activeSlide === index ? 'active' : ''}`}
                style={{ backgroundImage: `url(${img})` }}
              ></div>
            ))}
          </div>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <div className="hero-tagline">AGRICTRM</div>
            <h1 className="hero-title">
              Commodity trade and risk management<br />
              with just a <span>single touch</span>
            </h1>
            <p className="hero-description">
              AGRICTRM is the first Commodity Trade and Risk Management software solution that really simplifies the daily practices of commodity trade professionals. Designed by traders, for traders.
            </p>
            <a href="/demo/" className="demo-button">
              Get a free demo <i className="fas fa-arrow-right ml-2"></i>
            </a>
          </div>
        </section>

        {/* Simplify Commodity Trade Section */}
        <section className="section">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 65 65" fill="#ff910f">
                  <path d="M38.894.004c5.424.027 10.522 4.195 11.082 9.718 3.958.726 6.645 3.563 7.44 7.456 4.46.825 7.47 4.412 7.584 8.932a9.083 9.083 0 0 1-2.671 6.408c1.733 1.683 2.54 3.966 2.67 6.34l.001.04c-.085 4.62-3.118 8.019-7.583 8.932-.723 3.953-3.547 6.66-7.441 7.456-.624 5.665-5.558 9.578-11.09 9.718a10.98 10.98 0 0 1-6.364-2.035c-1.877 1.363-4.12 1.977-6.416 2.035-5.424-.027-10.522-4.195-11.082-9.718-3.958-.726-6.645-3.563-7.44-7.456-4.46-.825-7.47-4.412-7.584-8.932a9.083 9.083 0 0 1 2.671-6.408C.938 30.807.131 28.523.001 26.15L0 26.11c.085-4.62 3.118-8.019 7.583-8.932.723-3.953 3.547-6.66 7.441-7.456.624-5.665 5.558-9.578 11.09-9.718a10.98 10.98 0 0 1 6.364 2.035C34.355.676 36.598.062 38.894.004z" />
                </svg>
              </div>
              <h3 className="feature-title">Experience</h3>
              <p className="feature-description">20+ years of commodity trading expertise built into every feature.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="50" height="56" viewBox="0 0 65 56" fill="#ff910f">
                  <path d="M58.398 0A6.602 6.602 0 0 1 65 6.602v42.656a6.602 6.602 0 0 1-6.602 6.601H6.602A6.602 6.602 0 0 1 0 49.258V6.602A6.602 6.602 0 0 1 6.602 0h51.796z" />
                </svg>
              </div>
              <h3 className="feature-title">Implementation</h3>
              <p className="feature-description">Quick and seamless implementation with dedicated support team.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="50" height="65" viewBox="0 0 65 65" fill="#ff910f">
                  <path d="M48.242 0a6.602 6.602 0 0 1 6.602 6.602v7.617h3.047a4.063 4.063 0 0 1 4.062 4.062v35.547h1.524c.84 0 1.523.682 1.523 1.524v5.586A4.063 4.063 0 0 1 60.937 65H4.063A4.063 4.063 0 0 1 0 60.937v-5.585c0-.842.682-1.524 1.523-1.524h1.524V18.281a4.063 4.063 0 0 1 4.062-4.062h3.047V6.602A6.602 6.602 0 0 1 16.758 0h31.484z" />
                </svg>
              </div>
              <h3 className="feature-title">Support</h3>
              <p className="feature-description">24/7 dedicated support from commodity trading experts.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="50" height="65" viewBox="0 0 65 65" fill="#ff910f">
                  <path d="M34.531 0c.841 0 1.524.682 1.524 1.523V8.23c.942-.437 1.98-.598 3.008-.649 1.485-.002 2.641.371 3.897 1.053h15.438A6.602 6.602 0 0 1 65 15.234v37.07a6.602 6.602 0 0 1-6.602 6.602H46.211v3.047h3.555a1.524 1.524 0 0 1 0 3.047h-30.47a1.524 1.524 0 0 1 0-3.047h4.063v-3.047H10.664a6.602 6.602 0 0 1-6.601-6.601V30.977h-2.54A1.524 1.524 0 0 1 0 29.453V6.602A6.602 6.602 0 0 1 6.602 0h27.93z" />
                </svg>
              </div>
              <h3 className="feature-title">Flexible Infrastructure</h3>
              <p className="feature-description">Cloud-based or on-premise deployment to match your needs.</p>
            </div>
          </div>
        </section>

        {/* The AGRICTRM Vision Section */}
        <section className="section" style={{ background: '#f9f9f9', borderRadius: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'center' }}>
            <div>
              <h2 className="section-title">
                The AGRICTRM vision: <span>putting an end to mediocrity</span>
              </h2>
              <p style={{ color: '#666', lineHeight: '1.8', marginBottom: '20px' }}>
                Up until 2010, Commodity Trade and Risk Management software was only an affordable luxury for larger companies. Because of this, a group of experienced commodity trading and risk management professionals came together and decided to create an alternative. Our mission was not just developing the next generation of CTRM systems, but to make a solution that would truly meet the users' business and technical needs. Based on this vision, we founded AGRICTRM and started working on a commodity trading solution that we would want to use ourselves; one that would be useful and affordable for small and medium-sized companies.
              </p>
              <a href="/contact" className="demo-button" style={{ display: 'inline-block' }}>Contact us</a>
            </div>
            <div>
              <img src="https://www.agiboo.com/wp-content/uploads/2020/02/aboutus-allpage-1024x641.jpg" alt="AGRICTRM Vision" style={{ width: '100%', borderRadius: '12px' }} />
            </div>
          </div>
        </section>

        {/* AgriCTRM Tutorials Section */}
        <section className="section">
          <h2 className="section-title">
            Our latest <span>AGRICTRM Tutorials</span>
          </h2>
          <div className="tutorials-grid">
            {tutorials.map(tutorial => (
              <div key={tutorial.id} className="tutorial-card">
                <iframe
                  className="tutorial-iframe"
                  src={`https://www.youtube.com/embed/${tutorial.videoId}`}
                  title={tutorial.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <a href="/commodity-knowledge-center/" style={{ color: '#ff910f', textDecoration: 'none' }}>
              Go to our Knowledge Center for more AGRICTRM Tutorials! <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </section>

        {/* Specialized Commodities Section */}
        <section className="section" style={{ background: '#f5f5f5', borderRadius: '16px' }}>
          <h2 className="section-title">
            <span>AGRICTRM comes with unique features</span> for four specific commodities
          </h2>
          <div className="commodities-grid">
            {commodities.map(commodity => (
              <div key={commodity.id} className="commodity-card">
                <img src={commodity.image} alt={commodity.name} className="commodity-image" />
                <h3 className="commodity-name">{commodity.name}</h3>
                <a href={commodity.link} className="commodity-link">More information <i className="fas fa-arrow-right"></i></a>
              </div>
            ))}
          </div>
        </section>

        {/* Serving our customers Section */}
        <section className="section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
            <h2 className="section-title">
              Serving <span>our customers</span>
            </h2>
            <a href="/cases" className="demo-button" style={{ background: 'transparent', border: '2px solid #ff910f', color: '#ff910f' }}>View all cases</a>
          </div>
          <div className="blog-grid">
            {caseStudies.map(study => (
              <div key={study.id} className="blog-card">
                <img src={study.image} alt={study.title} className="blog-image" />
                <div className="blog-content">
                  <div className="blog-date">{study.company}</div>
                  <h3 className="blog-title">{study.title}</h3>
                  <a href={study.link} className="blog-link">Read More <i className="fas fa-arrow-right"></i></a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Latest Updates / News Section */}
        <section className="section" style={{ background: '#f9f9f9', borderRadius: '16px' }}>
          <h2 className="section-title">
            Latest <span>updates</span>
          </h2>
          <div className="blog-grid">
            {blogPosts.slice(0, 3).map(post => (
              <div key={post.id} className="blog-card">
                <img src={post.image} alt={post.title} className="blog-image" />
                <div className="blog-content">
                  <div className="blog-date">{post.date}</div>
                  <h3 className="blog-title">{post.title}</h3>
                  <a href={post.link} className="blog-link">Read More <i className="fas fa-arrow-right"></i></a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <h2 className="cta-title">
            Do you want to simplify your daily practice <span>of commodity trade?</span>
          </h2>
          <p className="cta-subtitle">
            Connect to our sales team to get started.
          </p>
          <div>
            <a href="/demo/" className="cta-button">
              Get a free demo <i className="fas fa-arrow-right ml-2"></i>
            </a>
            <a href="/contact/" className="cta-button cta-button-outline">
              Contact us
            </a>
          </div>
          <div style={{ marginTop: '30px' }}>
            <a href="https://www.linkedin.com/company/agiboo/" target="_blank" rel="noopener noreferrer" style={{ color: 'white', fontSize: '24px', marginRight: '15px' }}>
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://twitter.com/AgibooBV" target="_blank" rel="noopener noreferrer" style={{ color: 'white', fontSize: '24px', marginRight: '15px' }}>
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://www.facebook.com/pages/Aiboo-Commodity-Software-and-Consultancy/207840282574125" target="_blank" rel="noopener noreferrer" style={{ color: 'white', fontSize: '24px', marginRight: '15px' }}>
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://www.youtube.com/channel/UCnx0qjqTD19-tDppftgFthg" target="_blank" rel="noopener noreferrer" style={{ color: 'white', fontSize: '24px' }}>
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </section>
      </div>
    </>
  );
};

export default AgrictrmHomePage;