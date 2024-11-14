
import React from 'react';

const Contact = () => {
  // Define inline styles as objects
  const sectionStyle = {
    width: '100%',
    height: '100vh',
    paddingTop: '70px',
  };

  const containerStyle = {
    width: '80%',
    height: '80vh',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'linear-gradient(90deg, white 80%, #b2744c 20%)',
    borderRadius: '10%',
    padding: '20px',
    margin: '0 auto', // Center the container
  };

  const headingStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginTop: '70px',
    textAlign: 'center',
  };

  const headingSpanStyle = {
    color: 'var(--primary-color)',
  };

  const contactInfoStyle = {
    width: '30%',
    height: '56vh',
    background: 'var(--black-color)',
    marginTop: '20px',
    padding: '15px',
    color: 'var(--white-color)',
    borderRadius: '10px',
  };

  const contactInfoHeadingStyle = {
    color: 'var(--primary-color)',
    fontSize: '2rem',
    marginBottom: '20px',
  };

  const contactInfoTextStyle = {
    fontSize: '1rem',
    margin: '10px 0',
  };

  const formStyle = {
    width: '60%',
  };

  const formGroupStyle = {
    marginBottom: '15px',
  };

  const inputFieldStyle = {
    width: '100%',
    border: 'none',
    borderBottom: '1px solid var(--primary-color)',
    padding: '8px 0',
    background: 'transparent',
  };

  const buttonStyle = {
    width: '200px',
    height: '36px',
    border: 'none',
    background: 'var(--primary-color)',
    color: 'var(--white-color)',
    fontWeight: 'bold',
    marginTop: '2rem',
    cursor: 'pointer',
    transition: 'transform 0.3s ease',
  };

  const buttonHoverStyle = {
    backgroundColor: 'var(--primary-color)',
    color: 'var(--black-color)',
    borderRadius: '10px',
    transform: 'translateY(-5%)',
  };

  return (
    <section id="contact" style={sectionStyle}>
      <div style={headingStyle}>
        Contact <span style={headingSpanStyle}>Us</span>
      </div>
      <div style={containerStyle}>
        <div style={formStyle}>
          <form>
            <div style={formGroupStyle}>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" style={inputFieldStyle} />
            </div>
            <div style={formGroupStyle}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" style={inputFieldStyle} />
            </div>
            <div style={formGroupStyle}>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="3" style={inputFieldStyle}></textarea>
            </div>
            <button
              type="submit"
              style={buttonStyle}
              // onMouseEnter={(e) => (e.target.style = { ...buttonStyle, ...buttonHoverStyle })}
              // onMouseLeave={(e) => (e.target.style = buttonStyle)}
            >
              Send
            </button>
          </form>
        </div>
        <div style={contactInfoStyle}>
          <h1 style={contactInfoHeadingStyle}>Get in Touch</h1>
          <p style={contactInfoTextStyle}>
            <i className="fas fa-map-marker-alt"></i> 123 Coffee St, Brewtown
          </p>
          <p style={contactInfoTextStyle}>
            <i className="fas fa-phone"></i> +123 456 7890
          </p>
          <p style={contactInfoTextStyle}>
            <i className="fas fa-envelope"></i> contact@coffeeshop.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;

