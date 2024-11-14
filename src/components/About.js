import React from 'react';
import coffee from '../assets/coffee-about.jpg';
const About = () => {
  return (
    <div className="about" id="about">
      <div className="container">
        <div className="heading">About <span>Us</span></div>
        <div className="row">
          <div className="col-md-6">
            <div className="card">
              <img src={coffee} alt="about coffee" />
            </div>
          </div>
          <div className="col-md-6">
            <h3>What Makes Our Coffee Special?</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum minima numquam porro consequuntur ipsum...</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum minima numquam porro consequuntur ipsum...</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum minima numquam porro consequuntur ipsum...</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum minima numquam porro consequuntur ipsum...</p>
            
             <button id="about-btn">Learn More.</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
