import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const productLinks = [
    { name: 'Connect-Mentor', desc: 'Find a mentor to help you in real time' },
    { name: 'Connect-Mentor Events', desc: 'Attend and host virtual events for developers' },
    { name: 'DevProjects', desc: 'Learn programming by building projects' },
    { name: 'Arc', desc: 'Helping employers find talent for remote jobs' }
  ];

  const pageLinks = [
    'Become a Mentor',
    'How It Works',
    'Find Mentors',
    'Find Mentors',
    'Find a Tutor'
  ];

  const communityLinks = [
    'Community',
    'Blog',
    'Connect-Mentor For Students',
    'Connect-Mentor For Teams',
    'Code Review'
  ];

  const resourceLinks = [
    'Pair Programming',
    'Best Web Design Software',
    'Coding Starter Kit',
    'Connect-Mentor Reviews',
    'Best Language to Learn'
  ];

  const legalLinks = [
    'Cookie Policy',
    'Privacy Policy',
    'Terms of Service',
    'Careers',
    'Help Center'
  ];

  const handleComingSoon = (feature) => {
    alert(`${feature} - Coming Soon! This feature is currently under development.`);
  };

  return (
    <footer className="main-footer py-1">
      <div className="footer-content">
        <div className="footer-columns">
          {/* Products Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">PRODUCTS</h3>
            <ul className="footer-links">
              {productLinks.map((product, index) => (
                <li key={index} className="product-link-item">
                  <button 
                    className="footer-link product-link"
                    onClick={() => handleComingSoon(product.name)}
                  >
                    <span className="product-name">{product.name}</span>
                    <span className="product-desc">{product.desc}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">PAGES</h3>
            <ul className="footer-links">
              {pageLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    className="footer-link"
                    onClick={() => handleComingSoon(link)}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">COMMUNITY</h3>
            <ul className="footer-links">
              {communityLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    className="footer-link"
                    onClick={() => handleComingSoon(link)}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">RESOURCES</h3>
            <ul className="footer-links">
              {resourceLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    className="footer-link"
                    onClick={() => handleComingSoon(link)}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p className="copyright">© Copyright {currentYear} Connect-Mentor</p>
          </div>
          
          <div className="footer-bottom-center">
            <div className="footer-legal-links">
              {legalLinks.map((link, index) => (
                <button 
                  key={index}
                  className="footer-legal-link"
                  onClick={() => handleComingSoon(link)}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
          
          <div className="footer-bottom-right">
            <div className="footer-social">
              <button 
                className="social-link facebook"
                onClick={() => handleComingSoon('Facebook')}
                aria-label="Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
              
              <button 
                className="social-link twitter"
                onClick={() => handleComingSoon('Twitter')}
                aria-label="Twitter"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </button>
              
              <button 
                className="social-link linkedin"
                onClick={() => handleComingSoon('LinkedIn')}
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
