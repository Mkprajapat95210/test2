import React from 'react';
import { Link } from 'react-router-dom';

const PopularCategories: React.FC = () => {
  return (
    <section className="popular padding-y-120 overflow-hidden">
      <div className="container container-two">
        <div className="section-heading style-left mb-64">
          <h5 className="section-heading__title">Popular Categories</h5>
        </div>
        <div className="popular-slider arrow-style-two row gy-4">
          <div className="col-lg-2">
            <Link to="/all-product" className="popular-item w-100">
              <span className="popular-item__icon">
                <img src="/assets/images/icons/popular-icon1.svg" alt="" />
              </span>
              <h6 className="popular-item__title font-18">WordPress</h6>
              <span className="popular-item__qty text-body">15,296</span>
            </Link>
          </div>
          <div className="col-lg-2">
            <Link to="/all-product" className="popular-item w-100">
              <span className="popular-item__icon">
                <img src="/assets/images/icons/popular-icon2.svg" alt="" />
              </span>
              <h6 className="popular-item__title font-18">Plugin</h6>
              <span className="popular-item__qty text-body">15,296</span>
            </Link>
          </div>
          <div className="col-lg-2">
            <Link to="/all-product" className="popular-item w-100">
              <span className="popular-item__icon">
                <img src="/assets/images/icons/popular-icon3.svg" alt="" />
              </span>
              <h6 className="popular-item__title font-18">HTML</h6>
              <span className="popular-item__qty text-body">15,296</span>
            </Link>
          </div>
          <div className="col-lg-2">
            <Link to="/all-product" className="popular-item w-100">
              <span className="popular-item__icon">
                <img src="/assets/images/icons/popular-icon4.svg" alt="" />
              </span>
              <h6 className="popular-item__title font-18">Java Script</h6>
              <span className="popular-item__qty text-body">15,296</span>
            </Link>
          </div>
          <div className="col-lg-2">
            <Link to="/all-product" className="popular-item w-100">
              <span className="popular-item__icon">
                <img src="/assets/images/icons/popular-icon5.svg" alt="" />
              </span>
              <h6 className="popular-item__title font-18">Mobile App</h6>
              <span className="popular-item__qty text-body">15,296</span>
            </Link>
          </div>
          <div className="col-lg-2">
            <Link to="/all-product" className="popular-item w-100">
              <span className="popular-item__icon">
                <img src="/assets/images/icons/popular-icon6.svg" alt="" />
              </span>
              <h6 className="popular-item__title font-18">PHP Script</h6>
              <span className="popular-item__qty text-body">15,296</span>
            </Link>
          </div>
          <div className="col-lg-2">
            <Link to="/all-product" className="popular-item w-100">
              <span className="popular-item__icon">
                <img src="/assets/images/icons/popular-icon4.svg" alt="" />
              </span>
              <h6 className="popular-item__title font-18">Java Script</h6>
              <span className="popular-item__qty text-body">15,296</span>
            </Link>
          </div>
        </div>
        <div className="popular__button text-center">
          <Link to="/all-product" className="font-18 fw-600 text-heading hover-text-main text-decoration-underline font-heading">Explore More</Link>
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;