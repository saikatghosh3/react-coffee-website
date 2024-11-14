import React from 'react';
import arabicaCoffee from '../assets/arabica coffee.png';
import cappuccinoCoffee from '../assets/Cappuccino coffee.png';
import blackCoffee from '../assets/Black Coffee.png';
import decafCoffee from '../assets/Decaf caffee.png';
import '@fortawesome/fontawesome-free/css/all.min.css';


const Product = () => {
  return (
    <section id="product" className="product mb-4">
      <div className="container ">
        <div className="heading4 mb-4">Products</div>
      </div>
      <div className="container" id="container3">
        <div className="row">
          <div className="col-md-3 py-3 py-md-0">
            <div className="card">
              <img src={arabicaCoffee} alt="Arabica Coffee" />
              <div className="card-body">
                <h3>Arabic Coffee</h3>
                <p>
                  $120 <strike>$150</strike>{' '}
                  <span>
                    <i className="fa-solid fa-cart-shopping"></i>
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-3 py-3 py-md-0">
            <div className="card">
              <img src={cappuccinoCoffee} alt="Cappuccino Coffee" />
              <div className="card-body">
                <h3>C.Coffee</h3>
                <p>
                  $250 <strike>$350</strike>{' '}
                  <span>
                    <i className="fa-solid fa-cart-shopping"></i>
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-3 py-3 py-md-0">
            <div className="card">
              <img src={blackCoffee} alt="Black Coffee" />
              <div className="card-body">
                <h3>Black Coffee</h3>
                <p>
                  $130 <strike>$150</strike>{' '}
                  <span>
                    <i className="fa-solid fa-cart-shopping"></i>
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-3 py-3 py-md-0">
            <div className="card">
              <img src={decafCoffee} alt="Decaf Coffee" />
              <div className="card-body">
                <h3>Decaf Coffee</h3>
                <p>
                  $120 <strike>$150</strike>{' '}
                  <span>
                    <i className="fa-solid fa-cart-shopping"></i>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;
