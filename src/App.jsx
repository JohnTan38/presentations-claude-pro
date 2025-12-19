import { motion } from 'framer-motion';
import PresentationCard from './components/PresentationCard';
import './App.css';
import './globals.css';

function App() {
  const presentations = [
    {
      id: 1,
      title: 'DBS 3Q2024 Financial Analysis',
      gradient: 'var(--gradient-dbs)',
      url: 'https://docs.google.com/presentation/d/e/2PACX-1vQ9rMOZa6hDuK844hlBNu-EX63bPNVTKk_NRA31OQIpb2_U8d0k28ZAARZYpDtm-g/pub?start=true&loop=true&delayms=5000',
      logo: '/dbs_logo.png',
      logoAlt: 'DBS Bank logo',
      description: 'Deep dive on DBS profitability, record net profit and capital allocation.',
      delay: 0.1
    },
    {
      id: 2,
      title: 'OCBC 3Q2024 Financial Analysis',
      gradient: 'var(--gradient-ocbc)',
      url: 'https://docs.google.com/presentation/d/e/2PACX-1vRB5jhp0a0zAnMW0xfmJPV5IAi1Q_rYWIvhJgJOKD3RGCWyefv3i-4wn5S9v9HFhA/pub?start=true&loop=true&delayms=5000',
      logo: '/ocbc_logo.png',
      logoAlt: 'OCBC Bank logo',
      description: 'Covers OCBC growth momentum, fee-income expansion and asset quality.',
      delay: 0.2
    },
    {
      id: 3,
      title: 'Competitive Analysis & Investment Thesis',
      gradient: 'var(--gradient-comparison)',
      url: 'https://docs.google.com/presentation/d/e/2PACX-1vQA58eiWJuF2i1s9eyvaJhmIX4dlytuZxQlF8eP5x2Dct4SWDNsLE5z3HJDgq3W1Q/pub?start=true&loop=true&delayms=10000',
      icon: 'BI',
      description: 'Side-by-side insights plus allocation guidance for investment committees.',
      delay: 0.3
    }
  ];

  const comparisonHighlights = [
    {
      title: 'DBS: Profitability Powerhouse',
      accent: 'var(--gradient-dbs)',
      items: [
        '17.1% ROE vs. 13.4% at OCBC, underscoring superior profitability.',
        '$2.95B net profit, 49% higher quarterly earnings.',
        '36% larger asset base that reinforces scale advantages.'
      ]
    },
    {
      title: 'OCBC: The Growth Challenger',
      accent: 'var(--gradient-ocbc)',
      items: [
        '+7% loan and +11% deposit growth, highlighting business momentum.',
        '+34% surge in fee income from diversified revenue streams.',
        '0.9% NPL ratio, edging DBS on credit quality.'
      ]
    }
  ];

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">Professional Presentations</h1>
            <p className="hero-subtitle">Powered by Claude AI</p>
            <div className="hero-divider"></div>
          </motion.div>
        </div>
      </section>

      {/* Presentations Grid */}
      <section className="presentations">
        <div className="container">
          <div className="presentations-grid">
            {presentations.map((presentation) => (
              <PresentationCard
                key={presentation.id}
                title={presentation.title}
                gradient={presentation.gradient}
                url={presentation.url}
                icon={presentation.icon}
                logo={presentation.logo}
                logoAlt={presentation.logoAlt}
                description={presentation.description}
                delay={presentation.delay}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="comparison-insight">
        <div className="container">
          <div className="comparison-grid">
            <motion.div
              className="comparison-copy"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="comparison-pill">Infographic Update</div>
              <h2 className="comparison-title">DBS vs OCBC: Q3 2025 Head-to-Head Snapshot</h2>
              <p className="comparison-text">
                Reinforce the comparison deck with a ready-to-share infographic that distills
                the profitability vs. growth narrative before stakeholders dive into the full PPTX.
              </p>
              <div className="comparison-highlights">
                {comparisonHighlights.map((highlight) => (
                  <div className="comparison-panel" key={highlight.title}>
                    <div
                      className="comparison-panel-accent"
                      style={{ background: highlight.accent }}
                    ></div>
                    <h3>{highlight.title}</h3>
                    <ul>
                      {highlight.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="comparison-visual"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <img
                src="/dbs_ocbc_h2h.png"
                alt="DBS vs OCBC head-to-head infographic for Q3 2025"
                loading="lazy"
              />
              <p className="infographic-caption">
                Pair the infographic with the Competitive Analysis & Investment Thesis deck for every client session.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <motion.div
            className="footer-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <p className="footer-text">
              Copyright 2024 Banking Analytics | Insights for Investment Professionals
            </p>
            <div className="footer-badges">
              <span className="badge">DBS</span>
              <span className="badge">OCBC</span>
              <span className="badge">AI-Powered</span>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default App;
