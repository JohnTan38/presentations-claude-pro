import { motion } from 'framer-motion';
import './PresentationCard.css';

const PresentationCard = ({
  title,
  gradient,
  url,
  delay = 0,
  icon,
  logo,
  logoAlt,
  description
}) => {
  const handleClick = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const iconClass = `card-icon${logo ? ' card-icon--with-image' : ''}`;

  return (
    <motion.div
      className="presentation-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <div className="card-content">
        <div className={iconClass} style={{ background: gradient }}>
          {logo ? (
            <img src={logo} alt={logoAlt || `${title} logo`} loading="lazy" />
          ) : (
            icon
          )}
        </div>

        <h2 className="card-title">{title}</h2>

        <div className="card-divider" style={{ background: gradient }}></div>

        <p className="card-description">
          {description || 'Comprehensive quarterly financial analysis and strategic insights'}
        </p>

        <button
          className="card-button"
          onClick={handleClick}
          style={{ background: gradient }}
          aria-label={`View ${title} presentation`}
        >
          <span className="button-text">View Presentation</span>
          <svg
            className="button-icon"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.167 10h11.666M10 4.167L15.833 10 10 15.833"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="card-background" style={{ background: gradient }}></div>
    </motion.div>
  );
};

export default PresentationCard;
