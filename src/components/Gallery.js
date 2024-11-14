import React from 'react';
import gallery1 from '../assets/image1.png';
import gallery2 from '../assets/image2.png';
import gallery3 from '../assets/image3.png';
import gallery4 from '../assets/image4.png';
import gallery5 from '../assets/image5.png';
import gallery6 from '../assets/image6.png';


const Gallery = () => {
  return (
    <section id="gallery">
      <div className="heading2">Our <span>Gallery</span></div>
      <div className="container mb-4">
        <div className="row">
          <div className="col-md-3 py-3 mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery1} alt="gallery item" />
            </div>
          </div>
          <div className="col-md-3 py-3 mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery2} alt="gallery item" />
            </div>
          </div>
          <div className="col-md-3 py-3 mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery3} alt="gallery item" />
            </div>
          </div>
          <div className="col-md-3 py-3 mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery4}alt="gallery item" />
            </div>
          </div>
          <div className="col-md-3 py-3 mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery5} alt="gallery item" />
            </div>
          </div>
          <div className="col-md-3 py-3 mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery6} alt="gallery item" />
            </div>
          </div>
          <div className="col-md-3 py-3  mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery6} alt="gallery item" />
            </div>
          </div>
          <div className="col-md-3 py-3 mt-3 mb-3 py-md-0">
            <div className="card">
              <img src={gallery3} alt="gallery item" />
            </div>
          </div>
         
        </div>
      </div>
    </section>
  );
};

export default Gallery;


// Ei portion theke kaj kora lagbe kal  