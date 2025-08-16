import React from 'react';
import { Link } from 'react-router-dom';

interface SellerItemProps {
  bgColorClass: string;
  bgShapeSrc: string;
  title: string;
  description: string;
  buttonText: string;
}

const SellerItem: React.FC<SellerItemProps> = ({ bgColorClass, bgShapeSrc, title, description, buttonText }) => {
  return (
    <div className={`seller-item ${bgColorClass} position-relative z-index-1`}>
      <img src={bgShapeSrc} className="position-absolute start-0 top-0 z-index--1" alt="" />
      <h3 className="seller-item__title">{title}</h3>
      <p className="seller-item__desc fw-500 text-heading">{description}</p>
      <Link to="/register" className="btn btn-static-outline-black btn-xl pill fw-600">{buttonText}</Link>
    </div>
  );
};

const SupportSection: React.FC = () => {
  return (
    <div className="col-lg-12">
      <div className="support-two position-relative z-index-1 padding-t-60">
        <div className="row align-items-center">
          <div className="col-lg-3 col-sm-7">
            <div className="support-content ps-0">
              <h3 className="support-content__titleee mb-3">Support 24/7</h3>
              <p className="support-content__descc mb-3 font-19">Wanna talk? Send us a message</p>
              <a href="mailto:infomail@office.com" className="btn btn-main btn-lg fw-300 pill">infomail@office.com</a>
            </div>
          </div>
          <div className="col-lg-5 d-lg-block d-none">
            <div className="arrow-img h-100 d-flex align-items-end">
              <img src="/assets/images/shapes/arrow-shape-two.png" alt="" className="white-version" />
              <img src="/assets/images/shapes/arrow-shape-two-white.png" alt="" className="dark-version" />
            </div>
          </div>
          <div className="col-lg-4 col-sm-5 d-sm-block d-none">
            <div className="support-thumb text-center">
              <img src="/assets/images/thumbs/support-img2.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SellerSection: React.FC = () => {
  return (
    <section className="seller-two position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/spider-net.png" alt="" className="spider-net position-absolute bottom-0 end-0 z-index--1 white-version" />
      <img src="/assets/images/shapes/spider-net-dark.html" alt="" className="spider-net position-absolute bottom-0 end-0 z-index--1 dark-version" />
      <div className="container container-two">
        <div className="row gy-4">
          <div className="col-lg-6">
            <SellerItem
              bgColorClass=""
              bgShapeSrc="/assets/images/shapes/seller-bg.png"
              title="Become a Seller"
              description="Sellers receive 75% of the Item Price for items sold exclusively and 50% for items sold non-exclusively. See detailed informationabout the fee structure on Market."
              buttonText="Create Seller Account"
            />
          </div>
          <div className="col-lg-6">
            <SellerItem
              bgColorClass="bg-three"
              bgShapeSrc="/assets/images/shapes/seller-bg-three.png"
              title="Earn untill 40% commission"
              description="Our Market is the world’s largest creative market place, selling millions of digital assets every year. With 30% affiliate commission, earning money has never been easier!"
              buttonText="Get More Commission"
            />
          </div>
          <SupportSection />
        </div>
      </div>
    </section>
  );
};

export default SellerSection;
