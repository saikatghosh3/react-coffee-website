import React from 'react';
import blog1 from '../assets/b1.png';
import blog2 from '../assets/b2.png';
import blog3 from '../assets/b3.png';
const Blogs = () => {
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

  return (
    <section id="blogs">
      <div className="heading2">Latest <span>Blogs</span></div>
      <div className="container">
        <div className="row">
          <div className="col-md-4 py-3 py-md-0">
            <div className="card">
              <img src={blog1} alt="blog post" />
              <div className="card-body">
                <h5 className="card-title">5 Ways to Brew Coffee</h5>
                <p className="card-text">Explore different brewing methods.</p>
                <a href="#" style={buttonStyle} className="btn btn-primary ">Read More</a>
              </div>
            </div>
          </div>
          <div className="col-md-4 py-3 py-md-0">
            <div className="card">
              <img src={blog2} alt="blog post" />
              <div className="card-body">
                <h5 className="card-title">The Art of Latte</h5>
                <p className="card-text">Learn how to create latte art.</p>
                <a href="#" style={buttonStyle} className="btn btn-primary">Read More</a>
              </div>
            </div>
          </div>
          <div className="col-md-4 py-3 py-md-0">
            <div className="card">
              <img src={blog3} alt="blog post" />
              <div className="card-body">
                <h5 className="card-title">The Art of Latte</h5>
                <p className="card-text">Learn how to create latte art.</p>
                <a href="#" style={buttonStyle} className="btn btn-primary">Read More</a>
              </div>
            </div>
          </div>
         
          {/* Add more blog posts here as needed */}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
