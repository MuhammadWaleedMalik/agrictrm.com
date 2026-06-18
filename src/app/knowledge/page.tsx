"use client";

import React, { useState } from 'react';

// Video tutorial data
const videoTutorials = [
  {
    id: 1,
    title: "An introduction to the AgriCTRM Tutorials",
    episode: "Introduction",
    videoId: "XZ4YQ1SO30s",
    embedUrl: "https://www.youtube.com/embed/XZ4YQ1SO30s"
  },
  {
    id: 2,
    title: "Physical commodity contracts and its properties",
    episode: "Episode 1.1",
    videoId: "iN2di8bVM1s",
    embedUrl: "https://www.youtube.com/embed/iN2di8bVM1s"
  },
  {
    id: 3,
    title: "Deliveries and pricing",
    episode: "Episode 1.2",
    videoId: "qCTLuHw2xWg",
    embedUrl: "https://www.youtube.com/embed/qCTLuHw2xWg"
  },
  {
    id: 4,
    title: "Pricing and Fixed Contract Delivery",
    episode: "Episode 1.3",
    videoId: "Cz39vrgjC8M",
    embedUrl: "https://www.youtube.com/embed/Cz39vrgjC8M"
  },
  {
    id: 5,
    title: "Futures and Hedging Instruments",
    episode: "Episode 1.4",
    videoId: "TcjYgSHB1mM",
    embedUrl: "https://www.youtube.com/embed/TcjYgSHB1mM"
  },
  {
    id: 6,
    title: "Position Management and Mark to Market",
    episode: "Episode 1.5",
    videoId: "pIS9Y-Q5QAI",
    embedUrl: "https://www.youtube.com/embed/pIS9Y-Q5QAI"
  },
  {
    id: 7,
    title: "Logistics, Purchase and Sales Allocations",
    episode: "Episode 2.1",
    videoId: "J9FENfT5L-U",
    embedUrl: "https://www.youtube.com/embed/J9FENfT5L-U"
  },
  {
    id: 8,
    title: "Delivery Execution",
    episode: "Episode 2.2",
    videoId: "tpBLvp7_Zmc",
    embedUrl: "https://www.youtube.com/embed/tpBLvp7_Zmc"
  },
  {
    id: 9,
    title: "Finance",
    episode: "Episode 2.3",
    videoId: "aWick04IFFI",
    embedUrl: "https://www.youtube.com/embed/aWick04IFFI"
  },
  {
    id: 10,
    title: "AgriCTRM 4.0 Introduction in Spanish",
    episode: "AgriCTRM 4.0 Introduction",
    videoId: "S7pDuqUB8wk",
    embedUrl: "https://www.youtube.com/embed/S7pDuqUB8wk"
  },
  {
    id: 11,
    title: "AgriCTRM 4.0 Introduction Part 2 in Spanish",
    episode: "AgriCTRM 4.0 Introduction Part 2",
    videoId: "zDhwFP42MaQ",
    embedUrl: "https://www.youtube.com/embed/zDhwFP42MaQ"
  }
];

// Whitepaper data
const whitepapers = [
  {
    id: 1,
    title: "Whitepaper AgriCTRM 4.0",
    image: "https://www.agiboo.com/wp-content/uploads/2023/02/Whitepaper-Agiblocks.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Agiboo%20-%20Whitepaper%20Agiblocks%204.0.pdf"
  },
  {
    id: 2,
    title: "7 Things Commodity Traders",
    image: "https://www.agiboo.com/wp-content/uploads/2023/02/Whitepaper-7-things-commodity-traders.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Agiboo%20-%20Whitepaper%207%20Questions.pdf"
  },
  {
    id: 3,
    title: "Hedging 101",
    image: "https://www.agiboo.com/wp-content/uploads/2023/02/Whitepaper-Hedging-101.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Agiboo%20-%20Whitepaper%20Hedging.pdf"
  },
  {
    id: 4,
    title: "Six Signs You've Outgrown Your CTRM",
    image: "https://www.agiboo.com/wp-content/uploads/2023/02/Whitepaper-Six-signs.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Agiboo%20-%20Whitepaper%20Six%20signs%20youve%20outgrown%20your%20current%20CTRM%20solution.pdf"
  },
  {
    id: 5,
    title: "Specialized Commodities",
    image: "https://www.agiboo.com/wp-content/uploads/2023/02/Whitepaper-Specialized-Commodities.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Agiboo%20-%20Whitepaper%20Specialized%20Commodities.pdf"
  },
  {
    id: 6,
    title: "Product Sheet AgriCTRM",
    image: "https://www.agiboo.com/wp-content/uploads/2023/02/Product-Sheet-Agiboo.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Agiboo%20-%20Product%20Sheet%20-%20Version%202023.pdf"
  },
  {
    id: 7,
    title: "Biofuels Whitepaper",
    image: "https://www.agiboo.com/wp-content/uploads/2023/10/Scherm­afbeelding-2023-10-05-om-12.39.51.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Shared%20Marketing%20Folder/Whitepapers/Agiboo%20-%20Biofuels%20Whitepaper.pdf"
  },
  {
    id: 8,
    title: "Integrations and Microservices",
    image: "https://www.agiboo.com/wp-content/uploads/2024/03/whitepaper-integrations.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Shared%20Marketing%20Folder/Whitepapers/Agiboo%20-%20Whitepaper%20Integrations%20and%20microservices.pdf"
  },
  {
    id: 9,
    title: "Hedging AgriCTRM 4.0",
    image: "https://www.agiboo.com/wp-content/uploads/2024/10/whitepaper-hedging-agiblocks-4.0.png",
    link: "https://8338301.fs1.hubspotusercontent-na1.net/hubfs/8338301/Shared%20Marketing%20Folder/Whitepapers/Agiboo%20-%20Hedging%20Agiblocks%204.0%20Whitepaper.pdf"
  }
];

// Knowledge articles data
const knowledgeArticles = [
  {
    id: 1,
    title: "Biofuels",
    date: "12 October 2023",
    image: "https://www.agiboo.com/wp-content/uploads/2023/09/artiom-vallat-zgRKQKHf8v0-unsplash-1024x683.jpg",
    link: "https://www.agiboo.com/biofuels/",
    categories: ["energy"]
  },
  {
    id: 2,
    title: "Integrating CTRM Software with ERP and other systems for seamless data flow and collaboration across departments",
    date: "03 August 2023",
    image: "https://www.agiboo.com/wp-content/uploads/2023/08/Untitled-design-1024x1024.png",
    link: "https://www.agiboo.com/integrating-ctrm-software-with-erp-and-other-systems/",
    categories: ["supply-chain"]
  },
  {
    id: 3,
    title: "Blockchain in the commodity world",
    date: "",
    image: "https://www.agiboo.com/wp-content/uploads/2023/08/shubham-dhage-T9rKvI3N0NM-unsplash-1024x576.jpg",
    link: "https://www.agiboo.com/blockchain/",
    categories: ["trading"]
  },
  {
    id: 4,
    title: "AgriCTRM Specialized Commodities",
    date: "05 August 2021",
    image: "https://www.agiboo.com/wp-content/uploads/2020/02/services-allpage-1024x641.jpg",
    link: "https://www.agiboo.com/full-article-specialized-commodities/",
    categories: ["trading"]
  },
  {
    id: 5,
    title: "AgriCTRM Specialized Commodities: Episode 4 – Grains",
    date: "",
    image: "https://www.agiboo.com/wp-content/uploads/2021/08/paz-arando-zwZusrYAGoM-unsplash-1024x678.jpg",
    link: "https://www.agiboo.com/full-article-specialized-commodities-episode-4-grains/",
    categories: ["agricultural"]
  },
  {
    id: 6,
    title: "AgriCTRM Specialized Commodities: Episode 3 – Coffee",
    date: "28 July 2021",
    image: "https://www.agiboo.com/wp-content/uploads/2021/07/katya-austin-Adg9B8NTxj0-unsplash-1024x683.jpg",
    link: "https://www.agiboo.com/full-article-specialized-commodities-episode-3-coffee/",
    categories: ["agricultural"]
  },
  {
    id: 7,
    title: "AgriCTRM Specialized Commodities: Episode 2 – Cocoa",
    date: "27 July 2021",
    image: "https://www.agiboo.com/wp-content/uploads/2021/07/kyle-hinkson-fuuhb86A-tE-unsplash-1024x768.jpg",
    link: "https://www.agiboo.com/full-article-specialized-commodities-episode-2-cocoa/",
    categories: ["agricultural"]
  },
  {
    id: 8,
    title: "AgriCTRM Specialized Commodities: Episode 1 – Sugar",
    date: "20 July 2021",
    image: "https://www.agiboo.com/wp-content/uploads/2021/07/Field-sugarcane-St-George-Parish-Barbados-1024x683.jpeg",
    link: "https://www.agiboo.com/full-article-specialized-commodities-episode-1-sugar/",
    categories: ["agricultural"]
  },
  {
    id: 9,
    title: "Chickpeas",
    date: "22 January 2021",
    image: "https://www.agiboo.com/wp-content/uploads/2021/01/high-angle-chickpeas-beans-concept-1024x576.jpg",
    link: "https://www.agiboo.com/chickpeas/",
    categories: ["pulses-lentils-peas"]
  },
  {
    id: 10,
    title: "Lentils",
    date: "",
    image: "https://www.agiboo.com/wp-content/uploads/2021/01/yellow-green-red-lentils-brown-bowls-close-up-dark-wooden-table-1024x651.jpg",
    link: "https://www.agiboo.com/lentils/",
    categories: ["pulses-lentils-peas"]
  },
  {
    id: 11,
    title: "Figs",
    date: "",
    image: "https://www.agiboo.com/wp-content/uploads/2021/01/high-angle-bunch-autumn-figs-plate-1-1024x683.jpg",
    link: "https://www.agiboo.com/figs/",
    categories: ["dried-fruits"]
  },
  {
    id: 12,
    title: "Dates",
    date: "21 January 2021",
    image: "https://www.agiboo.com/wp-content/uploads/2021/01/dried-royal-dates-fruit-wooden-bowl-top-view-1024x683.jpg",
    link: "https://www.agiboo.com/dates/",
    categories: ["dried-fruits"]
  }
];

// Latest news data
const latestNews = [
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
  }
];

// Category filters
const categories = [
  { id: "all", name: "All articles" },
  { id: "dried-fruits", name: "(Dried) fruits" },
  { id: "agricultural", name: "Agricultural" },
  { id: "edible-oil", name: "Edible oil" },
  { id: "energy", name: "Energy" },
  { id: "market", name: "Market" },
  { id: "metals", name: "Metals" },
  { id: "nuts", name: "Nuts" },
  { id: "pulses-lentils-peas", name: "Pulses, Lentils & Peas" },
  { id: "risks", name: "Risks" },
  { id: "seeds", name: "Seeds" },
  { id: "supply-chain", name: "Supply chain" },
  { id: "trading", name: "Trading" }
];

export default function KnowledgePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleArticles, setVisibleArticles] = useState(12);

  const filteredArticles = activeCategory === "all" 
    ? knowledgeArticles 
    : knowledgeArticles.filter(article => article.categories.includes(activeCategory));

  const loadMoreArticles = () => {
    setVisibleArticles(prev => prev + 6);
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="site-content">
        {/* Hero Header */}
        <header className="post-header">
          <div className="post-overlay-figure" style={{ backgroundImage: "url('https://www.agiboo.com/wp-content/uploads/2020/03/Container-ship-commodities.jpg')" }}></div>
          <div className="post-overlay-quote">
            <div className="post-header-main">
              <div className="post-header-content">
                <div className="page-overlay-quote-category">Knowledge</div>
                <div className="page-overlay-quote-text">
                  <p>Understanding the unique commodity trade industry</p>
                </div>
                <div className="post-overlay-quote-link">
                  <a href="#page-main">Read more <i className="icon ml-1 fa fa-arrow-right"></i></a>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div id="page-main" className="page-main site-main">
          <div className="page-content">
            {/* Video Tutorials Section */}
            <section className="tutorials-section">
              <div className="section-header">
                <h2 className="section-title">AgriCTRM Videotutorials</h2>
                <div className="section-description">
                  <p>
                    AgriCTRM is the first Commodity Trade and Risk Management software solution that really simplifies the daily practices of commodity trade professionals. Designed by traders, it enables its users to focus on the essence of their trading. In our Commodity Knowledge Center you can find a host of links, articles and resources, but let's kick off with our series of video tutorials to help you get started. You can also watch our video tutorials on <a href="https://www.youtube.com/c/AgibooBV/videos" target="_blank" rel="noopener">our Youtube Channel.</a> Enjoy!
                  </p>
                </div>
              </div>

              <div className="videos-grid">
                {videoTutorials.slice(0, 9).map((video) => (
                  <div key={video.id} className="video-card">
                    <iframe
                      width="100%"
                      height="197"
                      src={video.embedUrl}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    ></iframe>
                    <div className="video-info">
                      <p className="video-episode">{video.episode}</p>
                      <h5 className="video-title">{video.title}</h5>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Whitepaper Library Section */}
            <section className="whitepaper-section">
              <h2 className="section-title">Whitepaper Library</h2>
              <div className="whitepaper-grid">
                {whitepapers.map((paper) => (
                  <div key={paper.id} className="whitepaper-card">
                    <a href={paper.link} target="_blank" rel="noopener noreferrer">
                      <img src={paper.image} alt={paper.title} className="whitepaper-image" />
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* Knowledge Center Section */}
            <section className="knowledge-center-section">
              <h2 className="section-title">Commodity Knowledge Center</h2>
              <div className="knowledge-description">
                <p>Commodity knowledge is essential to commodity trade, but also to successfully implement a CTRM solution. Any CTRM solution, but let's focus on AgriCTRM.</p>
                <p>The commodity trade industry has many different aspects, ranging from physical commodities, commodity trading, speculative trading, commodity logistics, finance and risk management. We aim to help you understand this unique industry in all of its different facets and how it relates to our commodity trade and risk management solution (CTRM) <a href="/solutions/">AgriCTRM</a> through this Knowledge Center. According to industry statistics, there's about a 75 percent failure rate when implementing any CTRM solution. Studies show it's not due to the product, but rather to the implementation. At AgriCTRM, we too believe that the success of a CTRM system depends on an effective implementation. Therefore, we've made it our mission to not only provide a best in class software solution, but an appropriate support system for accessible, successful implementation as well.</p>
                <p>There's a whole library of useful information and whitepapers here, and we do video's as well – as you've already seen above. Here, we have divided the topics into different categories, so that you can always find the information you need real easily. For example, if you click on 'Risks', you will find everything you need on the topic of risks, such as hedging, value at risk and option pricing.</p>
              </div>
            </section>

            {/* Filters and Articles */}
            <div className="articles-section">
              <div className="page-filters">
                {categories.map((cat) => (
                  <a
                    key={cat.id}
                    href="#"
                    className={activeCategory === cat.id ? "selected" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveCategory(cat.id);
                    }}
                  >
                    {cat.name}
                  </a>
                ))}
              </div>

              <div className="post-cards">
                {filteredArticles.slice(0, visibleArticles).map((article) => (
                  <div key={article.id} className="post-card">
                    <a href={article.link}>
                      <div className="post-card-image" style={{ backgroundImage: `url(${article.image})` }}></div>
                    </a>
                    <div className="post-card-meta">
                      <div className="text-size-small">{article.date}</div>
                    </div>
                    <h2 className="post-card-title">{article.title}</h2>
                    <a className="post-card-link" href={article.link}>
                      Read more <i className="icon ml-1 fa fa-arrow-right"></i>
                    </a>
                  </div>
                ))}
              </div>

              {visibleArticles < filteredArticles.length && (
                <div className="page-nav">
                  <button className="page-load-more" onClick={loadMoreArticles}>
                    More articles
                  </button>
                </div>
              )}
            </div>

            {/* Latest News Section */}
            <div className="insights-section">
              <div className="hr"></div>
              <br />
              <br />
              <span className="h2">Insights</span> <br />
              <h1 className="insights-heading">Latest news</h1>

              <div className="post-cards2">
                {latestNews.map((news) => (
                  <div key={news.id} className="post-card">
                    <a href={news.link}>
                      <div className="post-card-image" style={{ backgroundImage: `url(${news.image})` }}></div>
                    </a>
                    <div className="post-card-meta">
                      <div className="text-size-small">{news.date}</div>
                    </div>
                    <h2 className="post-card-title">{news.title}</h2>
                    <a className="post-card-link" href={news.link}>
                      Read more <i className="icon ml-1 fa fa-arrow-right"></i>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .site-content {
          max-width: 1400px;
          margin: 0 auto;
        }

        /* Hero Header */
        .post-header {
          position: relative;
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
        }

        .post-overlay-figure {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-size: cover;
          background-position: center;
          filter: brightness(0.7);
        }

        .post-overlay-quote {
          position: relative;
          z-index: 2;
          padding: 60px 20px;
        }

        .page-overlay-quote-category {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 3px;
          margin-bottom: 20px;
        }

        .page-overlay-quote-text p {
          font-size: 48px;
          font-weight: 600;
          max-width: 800px;
          margin: 0 auto 30px;
        }

        .post-overlay-quote-link a {
          color: white;
          text-decoration: none;
          font-weight: 600;
        }

        .post-overlay-quote-link a i {
          margin-left: 8px;
        }

        /* Page Main */
        .page-main {
          padding: 60px 20px;
        }

        .section-title {
          font-size: 32px;
          font-weight: 600;
          margin-bottom: 30px;
          color: #333;
        }

        .section-description {
          color: #555;
          line-height: 1.8;
          margin-bottom: 40px;
        }

        /* Videos Grid */
        .videos-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 60px;
        }

        .video-card {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
        }

        .video-card iframe {
          width: 100%;
          aspect-ratio: 16 / 9;
        }

        .video-info {
          padding: 15px;
        }

        .video-episode {
          color: #ff910f;
          font-size: 12px;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .video-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
        }

        /* Whitepaper Grid */
        .whitepaper-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          margin-bottom: 60px;
        }

        .whitepaper-card {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
        }

        .whitepaper-card:hover {
          transform: translateY(-5px);
        }

        .whitepaper-image {
          width: 100%;
          height: auto;
          display: block;
        }

        /* Knowledge Center */
        .knowledge-description {
          color: #555;
          line-height: 1.8;
          margin-bottom: 40px;
        }

        .knowledge-description p {
          margin-bottom: 20px;
        }

        .knowledge-description a {
          color: #ff910f;
          text-decoration: none;
        }

        /* Filters */
        .page-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 40px;
          padding-top: 20px;
        }

        .page-filters a {
          padding: 8px 16px;
          border: 1px solid #c5c5c5;
          border-radius: 50px;
          color: #000;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .page-filters a:hover,
        .page-filters a.selected {
          background: #dcdcdc;
          text-decoration: underline;
        }

        /* Post Cards */
        .post-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 40px;
        }

        .post-cards2 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin: 40px 0;
        }

        .post-card {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
        }

        .post-card:hover {
          transform: translateY(-5px);
        }

        .post-card-image {
          height: 200px;
          background-size: cover;
          background-position: center;
        }

        .post-card-meta {
          padding: 15px 15px 5px;
          font-size: 12px;
          color: #888;
        }

        .post-card-title {
          padding: 0 15px;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 15px;
          color: #333;
        }

        .post-card-link {
          display: inline-block;
          margin: 0 15px 20px;
          color: #ff910f;
          text-decoration: none;
          font-weight: 600;
        }

        .post-card-link i {
          margin-left: 5px;
        }

        /* Load More */
        .page-nav {
          text-align: center;
          margin: 40px 0;
        }

        .page-load-more {
          background: #ff910f;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 30px;
          cursor: pointer;
          font-size: 16px;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .page-load-more:hover {
          background: #e68200;
        }

        /* Insights Section */
        .hr {
          height: 1px;
          background: #ccc;
        }

        .h2 {
          font-size: 24px;
          font-weight: 600;
          color: #ff910f;
        }

        .insights-heading {
          font-size: 32px;
          font-weight: 600;
          margin: 20px 0;
          color: #333;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .videos-grid,
          .post-cards,
          .post-cards2 {
            grid-template-columns: repeat(2, 1fr);
          }
          .whitepaper-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .page-overlay-quote-text p {
            font-size: 32px;
          }
        }

        @media (max-width: 768px) {
          .videos-grid,
          .post-cards,
          .post-cards2,
          .whitepaper-grid {
            grid-template-columns: 1fr;
          }
          .page-overlay-quote-text p {
            font-size: 24px;
          }
          .section-title {
            font-size: 24px;
          }
        }
      `}</style>
    </>
  );
}