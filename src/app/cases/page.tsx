"use client";

import React, { useState } from 'react';
import Head from 'next/head';
import Script from 'next/script';

const AgrictrmCasesPage = () => {
  // Case studies data
  const caseStudies = [
    {
      id: 1,
      title: "Acalpo & AgriCTRM – efficiency gains and improved logistics",
      client: "Acalpo",
      image: "https://www.agiboo.com/wp-content/uploads/2022/11/Schermafbeelding-2022-11-08-om-14.03.40-300x216.png",
      link: "https://www.agiboo.com/acalpo-agiblocks-efficiency-gains-and-improved-logistics/"
    },
    {
      id: 2,
      title: "Carfax Commodities implements AgriCTRM – Case Study",
      client: "Carfax Commodities",
      image: "https://www.agiboo.com/wp-content/uploads/2022/08/doan-tuan-3QFQOxGCVmE-unsplash-300x200.jpg",
      link: "https://www.agiboo.com/carfax-commodities-implements-agiblocks/"
    },
    {
      id: 3,
      title: "Albrecht & Dill Trading supports AgriCTRM – Case Study",
      client: "Albrecht & Dill",
      image: "https://www.agiboo.com/wp-content/uploads/2021/06/Carlos-van-AD-300x212.jpg",
      link: "https://www.agiboo.com/albrecht-dill-trading-supports-agiblocks/"
    },
    {
      id: 4,
      title: "Agroforce selects AgriCTRM to take their commodity trading and risk management to the next level – Case Study",
      client: "Agroforce Commodities",
      image: "https://www.agiboo.com/wp-content/uploads/2020/09/2126-300x200.jpg",
      link: "https://www.agiboo.com/agroforce-select-agiblocks-to-take-their-commodity-trading-and-risk-management-to-the-next-level/"
    },
    {
      id: 5,
      title: "“AgriCTRM allows for a quick implementation” – Case Study with Tereos Commodities",
      client: "Tereos Group",
      image: "https://www.agiboo.com/wp-content/uploads/2016/04/tereos-group-factory-300x199.jpg",
      link: "https://www.agiboo.com/agiblocks-allow-a-quick-implementation/"
    },
    {
      id: 6,
      title: "Daarnhouwer highly values the flexibility of AgriCTRM – Case Study",
      client: "Daarnhouwer",
      image: "https://www.agiboo.com/wp-content/uploads/2021/12/HOME-NUTS_LRSQ-300x230.jpeg",
      link: "https://www.agiboo.com/agiblocks-case-study-daarnhouwer-values-the-flexibility-of-agiblocks/"
    }
  ];

  // Client logos - Row 1
  const clientLogosRow1 = [
    { id: 1, name: "Touton", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-touton-greytone.png", width: 160, height: 76 },
    { id: 2, name: "RCMA Group", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-rcm-agroup-greytone-1.png", width: 120, height: 33 },
    { id: 3, name: "Daarnhouwer", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-daarnhouwer-greytone-1.png", width: 160, height: 80 },
    { id: 4, name: "Tereos", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-tereos-greytone-1.png", width: 100, height: 28 },
    { id: 5, name: "Hottlet", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-hottlet-greytone-1.png", width: 100, height: 33 }
  ];

  // Client logos - Row 2
  const clientLogosRow2 = [
    { id: 1, name: "TRC", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/TRC.jpg", width: 160, height: 80 },
    { id: 2, name: "N", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/N.jpg", width: 160, height: 80 },
    { id: 3, name: "HCCO", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/hcco.jpg", width: 160, height: 80 },
    { id: 4, name: "MSM", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/msm.jpg", width: 160, height: 80 },
    { id: 5, name: "BeGreen Trading", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/BeGreentrading.jpg", width: 160, height: 80 }
  ];

  // Client logos - Row 3
  const clientLogosRow3 = [
    { id: 1, name: "VKB", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/vkb.jpg", width: 160, height: 80 },
    { id: 2, name: " Huyser", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/huyser.jpg", width: 160, height: 80 },
    { id: 3, name: "Skor", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/skor.jpg", width: 160, height: 80 },
    { id: 4, name: "Scipio", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/scipio.jpg", width: 160, height: 80 },
    { id: 5, name: "Partners Metal", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/partnersmetal.jpg", width: 160, height: 80 }
  ];

  // Client logos - Row 4
  const clientLogosRow4 = [
    { id: 1, name: "GAR", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/gar.jpg", width: 160, height: 80 },
    { id: 2, name: "Farmers", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/farmers.jpg", width: 160, height: 80 },
    { id: 3, name: "Magdalena", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/magdalena.jpg", width: 160, height: 80 },
    { id: 4, name: "Equatorial Traders", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/equatorialtraders.jpg", width: 160, height: 80 },
    { id: 5, name: "DR Wakefield", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/DRwakefield.jpg", width: 160, height: 80 }
  ];

  // Client logos - Row 5
  const clientLogosRow5 = [
    { id: 1, name: "Cocoa Source", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/cocoasource.jpg", width: 160, height: 80 },
    { id: 2, name: "Cereza", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/cereza.jpg", width: 160, height: 80 },
    { id: 3, name: "AD", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/AD.jpg", width: 160, height: 80 },
    { id: 4, name: "Agriforce", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/agriforce.jpg", width: 160, height: 80 },
    { id: 5, name: "Argrana Studen", logo: "https://www.agiboo.com/wp-content/uploads/2021/06/argranastuden.jpg", width: 160, height: 80 }
  ];

  return (
    <>
      <Head>
        <title>Cases - Customers about AgriCTRM CTRM making a difference | AGRICTRM</title>
        <meta name="description" content="AgriCTRM has been implemented in various industries, serving customers by simplifying and improving their commodity trade and risk management operations." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700;900&display=swap" rel="stylesheet" />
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

        .post-overlay-quote-tite {
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 2px;
          margin-bottom: 20px;
          color: #ff910f;
        }

        .post-overlay-quote-text p {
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

        /* Case Cards */
        .case-cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 40px;
          margin-bottom: 60px;
        }

        .case-card {
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .case-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .case-card-image {
          width: 100%;
          height: 200px;
          background-size: cover;
          background-position: center;
          transition: transform 0.3s;
        }

        .case-card:hover .case-card-image {
          transform: scale(1.02);
        }

        .case-card-meta {
          padding: 20px 20px 10px;
          font-size: 0.8rem;
          color: #ff910f;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .case-card-title {
          padding: 0 20px;
          font-size: 1.2rem;
          font-weight: 600;
          color: #282828;
          line-height: 1.4;
          margin-bottom: 15px;
        }

        .case-card-link {
          display: inline-block;
          margin: 0 20px 20px;
          color: #ff910f;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .case-card-link i {
          margin-left: 5px;
          transition: transform 0.3s;
        }

        .case-card-link:hover i {
          transform: translateX(5px);
        }

        /* Clients Section */
        .clients-section {
          margin-top: 60px;
          padding-top: 40px;
          border-top: 1px solid #e0e0e0;
        }

        .clients-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 40px;
          margin-bottom: 40px;
        }

        .client-item {
          text-align: center;
        }

        .client-logo {
          max-width: 160px;
          height: auto;
          filter: grayscale(100%);
          opacity: 0.6;
          transition: all 0.3s;
        }

        .client-logo:hover {
          filter: grayscale(0);
          opacity: 1;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .post-header-main {
            padding: 0 20px;
          }
          .page-main {
            padding: 40px 20px;
          }
          .case-cards {
            grid-template-columns: 1fr;
          }
          .clients-row {
            gap: 20px;
          }
          .client-logo {
            max-width: 120px;
          }
        }
      `}</style>

      <div className="site-wrapper">
        {/* Post Header */}
        <header className="post-header">
          <div className="post-overlay-figure" style={{ backgroundImage: "url(https://www.agiboo.com/wp-content/uploads/2020/02/cases.jpg)" }}></div>
          <div className="post-overlay-quote">
            <div className="post-header-main">
              <div className="post-header-content">
                <div className="post-overlay-quote-tite">
                  Cases
                </div>
                <div className="post-overlay-quote-text">
                  <p>Our customers about AgriCTRM making a difference</p>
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
            <h1>Cases</h1>
            <p>
              <a href="/solutions/">AgriCTRM</a> has been implemented in various industries, serving customers by simplifying and improving their commodity trade and risk management operations. In the cases below, some of our clients (<a href="https://tereos.com/en/group/" target="_blank" rel="noopener">Tereos Group</a>, <a href="https://www.linkedin.com/company/rcmagroup/" target="_blank" rel="noopener">RCMA Group</a>, <a href="https://www.daarnhouwer.nl/" target="_blank" rel="noopener">Daarnhouwer</a>, <a href="https://www.albrecht-dill.de/" target="_blank" rel="noopener">Albrecht &amp; Dill Trading</a>, <a href="https://www.linkedin.com/company/agroforce-commodities-sa/about/" target="_blank" rel="noopener">Agroforce</a>, <a href="https://www.suedzucker.com/" target="_blank" rel="noopener">Hottlet Sugar Trading</a> and <a href="https://carfaxcommodities.com/" target="_blank" rel="noopener">Carfax Commodities</a>) explain why they selected <a href="/solutions/" target="_blank" rel="noopener">AgriCTRM</a> and how it made a difference in their daily work.
            </p>
          </div>

          {/* Case Studies Grid */}
          <div className="case-cards">
            {caseStudies.map(caseStudy => (
              <div key={caseStudy.id} className="case-card">
                <a href={caseStudy.link}>
                  <div className="case-card-image" style={{ backgroundImage: `url(${caseStudy.image})` }}></div>
                </a>
                <div className="case-card-meta">
                  {caseStudy.client}
                </div>
                <h3 className="case-card-title">{caseStudy.title}</h3>
                <a className="case-card-link" href={caseStudy.link}>Read more <i className="fas fa-arrow-right"></i></a>
              </div>
            ))}
          </div>

          {/* Clients Section - Row 1 */}
          <div className="clients-section">
            <div className="clients-row">
              {clientLogosRow1.map(client => (
                <div key={client.id} className="client-item">
                  <img src={client.logo} alt={client.name} className="client-logo" style={{ width: client.width, height: 'auto' }} />
                </div>
              ))}
            </div>

            {/* Clients Section - Row 2 */}
            <div className="clients-row">
              {clientLogosRow2.map(client => (
                <div key={client.id} className="client-item">
                  <img src={client.logo} alt={client.name} className="client-logo" style={{ width: client.width, height: 'auto' }} />
                </div>
              ))}
            </div>

            {/* Clients Section - Row 3 */}
            <div className="clients-row">
              {clientLogosRow3.map(client => (
                <div key={client.id} className="client-item">
                  <img src={client.logo} alt={client.name} className="client-logo" style={{ width: client.width, height: 'auto' }} />
                </div>
              ))}
            </div>

            {/* Clients Section - Row 4 */}
            <div className="clients-row">
              {clientLogosRow4.map(client => (
                <div key={client.id} className="client-item">
                  <img src={client.logo} alt={client.name} className="client-logo" style={{ width: client.width, height: 'auto' }} />
                </div>
              ))}
            </div>

            {/* Clients Section - Row 5 */}
            <div className="clients-row">
              {clientLogosRow5.map(client => (
                <div key={client.id} className="client-item">
                  <img src={client.logo} alt={client.name} className="client-logo" style={{ width: client.width, height: 'auto' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AgrictrmCasesPage;