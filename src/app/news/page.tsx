"use client";

import React, { useState } from 'react';
import Head from 'next/head';
import Script from 'next/script';

const AgrictrmNewsPage = () => {
  const [visiblePosts, setVisiblePosts] = useState(12);
  const [loading, setLoading] = useState(false);

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Real-time risk management: what does it really mean (for the commodity trader)?",
      date: "08 May 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/quang-nguyen-vinh-JmBiOr2foXI-unsplash-1024x683.jpg",
      link: "https://www.agiboo.com/real-time-risk-management/"
    },
    {
      id: 2,
      title: "How (proper) Mark to Market-functionality changes the way you manage soft commodity risk",
      date: "01 May 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/carlos-felipe-ramirez-mesa-Ni7Cfu8AIMI-unsplash-1024x683.jpg",
      link: "https://www.agiboo.com/how-proper-mark-to-market-functionality-changes-the-way-you-manage-soft-commodity-risk/"
    },
    {
      id: 3,
      title: "An Agricultural CTRM is not the same as an Energy CTRM– and why that matters",
      date: "08 April 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/getty-images-17RKft4BeFM-unsplash-1024x679.jpg",
      link: "https://www.agiboo.com/an-agricultural-ctrm-is-not-the-same-as-an-energy-ctrm-and-why-that-matters/"
    },
    {
      id: 4,
      title: "Mark to Market in AgriCTRM: accessing your P&L with ease and precision",
      date: "15 February 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2025/11/getty-images-DMMLVzbWSwk-unsplash-1024x682.jpg",
      link: "https://www.agiboo.com/mark-to-market-in-agiblocks-accessing-your-pl-with-ease-and-precision/"
    },
    {
      id: 5,
      title: "Solving commodity trade challenges with AgriCTRM Add-ons (1): Sampling",
      date: "31 January 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2025/11/coffee-plant-sampling-1024x682.jpg",
      link: "https://www.agiboo.com/solving-commodity-trade-challenges-with-agiblocks-add-ons-1-sampling/"
    },
    {
      id: 6,
      title: "Unlock the full potential of AgriCTRM by tuning our software to your business needs with AgriCTRM add-ons, our optional features",
      date: "18 January 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2025/11/cacao-beans-1024x683.jpg",
      link: "https://www.agiboo.com/unlock-the-full-potential-of-agiblocks-by-tuning-our-software-to-your-business-needs-with-agiboo-add-ons-our-optional-features/"
    },
    {
      id: 7,
      title: "Happy Holidays from AgriCTRM! Season's greetings and a quick recap of 2025, a year of progress and innovation",
      date: "18 December 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/12/christmas.png",
      link: "https://www.agiboo.com/happy-holidays-from-agiboo-seasons-greetings-and-a-quick-recap-of-2025-a-year-of-progress-and-innovation/"
    },
    {
      id: 8,
      title: "AgriCTRM @ World of Coffee: grounds for brewing connections",
      date: "27 October 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/11/xavier-von-erlach-yEsQzAhDKQs-unsplash-1024x655.jpg",
      link: "https://www.agiboo.com/agiboo-world-of-coffee-grounds-for-brewing-connections/"
    },
    {
      id: 9,
      title: "Abdo Darakji promoted to AgriCTRM Customer Success Team Leader",
      date: "08 October 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/10/cocoapods-1024x745.png",
      link: "https://www.agiboo.com/abdo-darakji-promoted-to-agiboo-customer-success-team-leader/"
    },
    {
      id: 10,
      title: "AI in Commodity Trading – A Series – Part IV: Getting started with AI enhancement",
      date: "07 August 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/08/getty-images-VbgQwIXjFOs-unsplash.jpg",
      link: "https://www.agiboo.com/ai-in-commodity-trading-a-series-part-iv-getting-started-with-ai-enhancement/"
    },
    {
      id: 11,
      title: "AgriCTRM & ISAE 3402",
      date: "06 August 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/08/coffeefarmer-1024x952.png",
      link: "https://www.agiboo.com/agiblocks-isae-3402/"
    },
    {
      id: 12,
      title: "AgriCTRM @ World of Coffee (June 26-28 Geneva) – see you there?",
      date: "25 June 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/06/visualsoflukas-AWjVCFcUIbY-unsplash-1024x683.jpg",
      link: "https://www.agiboo.com/agiboo-world-of-coffee-june-26-28-geneva-see-you-there/"
    },
    {
      id: 13,
      title: "Understanding the global sugar market: trends and forecasts for 2025",
      date: "15 May 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/05/sugar-cane-1024x683.jpg",
      link: "https://www.agiboo.com/understanding-global-sugar-market/"
    },
    {
      id: 14,
      title: "The impact of climate change on cocoa production",
      date: "02 April 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/04/cocoa-farm-1024x683.jpg",
      link: "https://www.agiboo.com/climate-change-impact-cocoa-production/"
    },
    {
      id: 15,
      title: "Coffee price volatility: how CTRM software helps manage risk",
      date: "10 March 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/03/coffee-beans-1024x683.jpg",
      link: "https://www.agiboo.com/coffee-price-volatility-ctrm-risk-management/"
    },
    {
      id: 16,
      title: "Grain trading in 2025: challenges and opportunities",
      date: "20 February 2025",
      image: "https://www.agiboo.com/wp-content/uploads/2025/02/grain-field-1024x683.jpg",
      link: "https://www.agiboo.com/grain-trading-2025-challenges-opportunities/"
    }
  ];

  // Categories data
  const categories = [
    {
      name: "News, stories and events",
      slug: "news-and-events",
      children: [
        { name: "AgriCTRM updates", slug: "agiblocks-updates" },
        { name: "Stories", slug: "stories" },
        { name: "Upcoming events", slug: "upcoming-events" },
        { name: "Jobs", slug: "jobs" }
      ]
    },
    {
      name: "Commodity trade and risk management",
      slug: "commodity-trade",
      children: [
        { name: "Commodity trading", slug: "commodity-trading" },
        { name: "The market", slug: "the-market" },
        { name: "Risk management", slug: "risk-management" },
        { name: "Physical commodity management", slug: "physical-commodity-management" }
      ]
    },
    {
      name: "Commodities",
      slug: "commodities",
      children: [
        { name: "Agricultural", slug: "agricultural-commodities" },
        { name: "Metals", slug: "metal-commodities" },
        { name: "Energy", slug: "energy-commodities" }
      ]
    },
    {
      name: "AgriCTRM",
      slug: "agiboo",
      children: [
        { name: "Case studies", slug: "case-studies" },
        { name: "White papers", slug: "white-papers" }
      ]
    }
  ];

  const loadMoreArticles = () => {
    setLoading(true);
    setTimeout(() => {
      setVisiblePosts(prev => prev + 6);
      setLoading(false);
    }, 500);
  };

  return (
    <>
      <Head>
        <title>News & Insights | AGRICTRM - Commodity trade news, insights and helpful resources</title>
        <meta name="description" content="We aim to help you understand the unique commodity trade industry by giving you the latest updates, ins and outs, commodity news and more." />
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

        /* Post Header */
        .post-header {
          position: relative;
          width: 100%;
          min-height: 550px;
          overflow: hidden;
        }

        .post-overlay-figure {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .post-overlay-figure::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
        }

        .post-overlay-quote {
          position: relative;
          z-index: 2;
          height: 100%;
          min-height: 550px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .post-header-main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          text-align: center;
        }

        .post-header-content {
          color: white;
        }

        .page-overlay-quote-category {
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 2px;
          margin-bottom: 20px;
          color: #ff910f;
        }

        .page-overlay-quote-text p {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 30px;
        }

        .post-overlay-quote-link a {
          color: white;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: gap 0.3s;
        }

        .post-overlay-quote-link a:hover {
          gap: 12px;
        }

        /* Page Main */
        .page-main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 40px;
        }

        .page-content {
          text-align: center;
          margin-bottom: 60px;
        }

        .page-content h1 {
          font-size: clamp(2rem, 4vw, 2.5rem);
          font-weight: 700;
          color: #282828;
          margin-bottom: 20px;
        }

        .page-content p {
          color: #666;
          line-height: 1.8;
          max-width: 800px;
          margin: 0 auto;
        }

        .page-content p a {
          color: #ff910f;
          text-decoration: none;
        }

        .page-content p a:hover {
          text-decoration: underline;
        }

        /* Post Cards */
        .post-cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
        }

        .post-card {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .post-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .post-card-image {
          width: 100%;
          height: 220px;
          background-size: cover;
          background-position: center;
          transition: transform 0.3s;
        }

        .post-card:hover .post-card-image {
          transform: scale(1.02);
        }

        .post-card-meta {
          padding: 20px 20px 10px;
          font-size: 0.8rem;
          color: #999;
        }

        .post-card-title {
          padding: 0 20px;
          font-size: 1.2rem;
          font-weight: 600;
          color: #282828;
          line-height: 1.4;
          margin-bottom: 15px;
        }

        .post-card-link {
          display: inline-block;
          margin: 0 20px 20px;
          color: #ff910f;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .post-card-link i {
          margin-left: 5px;
          transition: transform 0.3s;
        }

        .post-card-link:hover i {
          transform: translateX(5px);
        }

        /* Load More Button */
        .page-nav {
          text-align: center;
          margin-top: 20px;
        }

        .page-load-more {
          background: #ff910f;
          color: white;
          border: none;
          padding: 12px 32px;
          border-radius: 4px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }

        .page-load-more:hover {
          background: #e07e0a;
        }

        .page-load-more:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Categories Section */
        .page-subcategories-wrapper {
          margin-top: 60px;
          padding-top: 40px;
          border-top: 1px solid #e0e0e0;
        }

        .page-subcategories-wrapper h6 {
          font-size: 0.8rem;
          font-weight: 600;
          color: #999;
          letter-spacing: 1px;
        }

        .page-subcategories-wrapper h2 {
          font-size: 1.8rem;
          font-weight: 700;
          color: #282828;
          margin-bottom: 30px;
        }

        .page-subcategories {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
        }

        .subcategory {
          margin-bottom: 20px;
        }

        .subpage-title {
          margin-bottom: 15px;
        }

        .subpage-title a {
          font-size: 1rem;
          font-weight: 700;
          color: #282828;
          text-decoration: none;
        }

        .subpage-title a:hover {
          color: #ff910f;
        }

        .subpage-children {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .subpage-child h6 a {
          font-size: 0.9rem;
          font-weight: 400;
          color: #666;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }

        .subpage-child h6 a:hover {
          color: #ff910f;
        }

        .subpage-child h6 a i {
          margin-left: 8px;
          font-size: 0.7rem;
          transition: transform 0.3s;
        }

        .subpage-child h6 a:hover i {
          transform: translateX(5px);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .post-header-main {
            padding: 0 20px;
          }
          .page-main {
            padding: 40px 20px;
          }
          .post-cards {
            grid-template-columns: 1fr;
          }
          .page-subcategories {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="site-wrapper">
        {/* Post Header */}
        <header className="post-header">
          <div className="post-overlay-figure" style={{ backgroundImage: "url(https://www.agiboo.com/wp-content/uploads/2020/02/insights.jpg)" }}></div>
          <div className="post-overlay-quote">
            <div className="post-header-main">
              <div className="post-header-content">
                <div className="page-overlay-quote-category">
                  News
                </div>
                <div className="page-overlay-quote-text">
                  <p>We aim to help you understand this unique industry</p>
                </div>
                <div className="post-overlay-quote-link">
                  <a href="#page-main">Read more <i className="fas fa-arrow-right"></i></a>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Main Content */}
        <div id="page-main" className="page-main">
          <div className="page-content">
            <h1>News &amp; insights</h1>
            <p>
              We aim to help you understand the unique commodity trade industry by giving you the latest updates, ins and outs, commodity news and more. If you are looking for more in-depth articles and resources, check out our <a href="/commodity-knowledge-center/" target="_blank" rel="noopener">Knowledge Center</a>.
            </p>
          </div>

          {/* Posts Grid */}
          <div className="post-cards">
            {blogPosts.slice(0, visiblePosts).map(post => (
              <div key={post.id} className="post-card">
                <a href={post.link}>
                  <div className="post-card-image" style={{ backgroundImage: `url(${post.image})` }}></div>
                </a>
                <div className="post-card-meta">
                  <div className="text-size-small">{post.date}</div>
                </div>
                <h2 className="post-card-title">{post.title}</h2>
                <a className="post-card-link" href={post.link}>Read more <i className="fas fa-arrow-right"></i></a>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visiblePosts < blogPosts.length && (
            <div className="page-nav">
              <button 
                className="page-load-more" 
                onClick={loadMoreArticles}
                disabled={loading}
              >
                {loading ? 'Loading...' : 'More articles'}
              </button>
            </div>
          )}

          {/* Categories Section */}
          <div className="page-subcategories-wrapper">
            <h6 className="text-size-small mb-0">Categories</h6>
            <br />
            <h2 className="text-size-3">News</h2>

            <div className="page-subcategories">
              {categories.map((category, idx) => (
                <div key={idx} className="subcategory">
                  <h6 className="subpage-title">
                    <a href={`/category/${category.slug}/`}>{category.name}</a>
                  </h6>
                  <div className="subpage-children">
                    {category.children.map((child, childIdx) => (
                      <div key={childIdx} className="subpage-child">
                        <h6>
                          <a href={`/category/${category.slug}/${child.slug}/`}>
                            {child.name} <i className="fas fa-arrow-right"></i>
                          </a>
                        </h6>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AgrictrmNewsPage;