import React from 'react';
import img1 from '../assets/c1.png';
import img2 from '../assets/c2.png';
import img3 from '../assets/c3.png';
const TopCategories = () => {
  return (
    <section id="top-cards">
      <div className="heading2">Top <span>Categories</span></div>
      <div className="container">
        <div className="row">
          <div className="col-md-4 py-3 py-md-0">
            <div className="card"><img src={img1} alt="category 1" /></div>
          </div>
          <div className="col-md-4 py-3 py-md-0">
            <div className="card"><img src={img2} alt="category 2" /></div>
          </div>
          <div className="col-md-4 py-3 py-md-0">
            <div className="card"><img src={img3} alt="category 3" /></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopCategories;
