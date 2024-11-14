
import React from 'react';
import logo from '../assets/logo.png';

const Footer = () => {
  // Inline style objects
  const footerStyle = {
    width: '100%',
    height:'30%',
    background: 'var(--primary-color)',
    marginTop: '50px',
    padding: '20px 0',
  };

  const containerStyle = {
    width: '80%',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  };

  const logoStyle = {
    width: '180px',
    borderRadius: '10px',
    marginTop: '1rem',
    cursor: 'pointer',
    marginLeft:'-7rem',
  };

  const socialLinksStyle = {
    display: 'flex',
    gap: '10px',
    marginTop: '30px',
  };

  const socialIconStyle = {
    fontSize: '1rem',
    padding: '10px',
    background: 'var(--black-color)',
    color: 'var(--white-color)',
    borderRadius: '10px',
    cursor: 'pointer',
  };

  const creditTextStyle = {
    color: 'var(--black-color)',
    marginTop: '1.5rem',
    textShadow: '0px 0px 1px black',
  };

  const linkStyle = {
    textDecoration: 'none',
    color: 'var(--black-color)',
    marginLeft: '10px',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        {/* Logo */}
        <div className="footer-logo">
          <img
            src={logo}
            alt="Coffee Shop Logo"
            style={logoStyle}
          />
        </div>
        
        {/* Social Links */}
        <div style={socialLinksStyle}>
          <i className="fab fa-facebook" style={socialIconStyle}></i>
          <i className="fab fa-twitter" style={socialIconStyle}></i>
          <i className="fab fa-instagram" style={socialIconStyle}></i>
          <i className="fab fa-youtube" style={socialIconStyle}></i>
        </div>

        {/* Footer Credits */}
        <div style={creditTextStyle}>
          <p>&copy; 2024 Coffee Shop. All Rights Reserved.</p>
          <a href="#" style={linkStyle}>Privacy Policy</a>
          <a href="#" style={linkStyle}>Terms of Use</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

