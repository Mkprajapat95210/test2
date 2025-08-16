import React from 'react';

interface PricingItemProps {
  iconSrc: string;
  planName: string;
  price: string;
  isPopular: boolean;
}

const PricingItem: React.FC<PricingItemProps> = ({ iconSrc, planName, price, isPopular }) => {
  return (
    <div className="col-lg-4 col-sm-6">
      <div className="pricing-item box-shadow-lg hover-bg-main">
        <img src="/assets/images/gradients/price-hover-bg.png" alt="" className="hover-bg" />
        <div className="pricing-item__top">
          <div className="flx-between flex-nowrap">
            <span className="pricing-item__icon">
              <img src={iconSrc} alt="" />
            </span>
            <span className={`popular-badge ${isPopular ? '' : 'd-none'}`}>{isPopular ? 'Most Popular' : ''}</span>
          </div>
          <h5 className="pricing-item__title mb-0 mt-2">{planName}</h5>
        </div>
        <div className="pricing-item__content">
          <h3 className="pricing-item__price mb-2"> {price} <span className="text font-14 text-body font-body fw-400">/Per Month</span> </h3>
          <p className="pricing-item__desc">Essential services to start your journey</p>
          <a href="#" className="btn btn-outline-light btn-lg pill w-100">Get Started</a>
        </div>
        <div className="pricing-item__lists">
          <ul className="text-list">
            <li className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              Up to 30 members
            </li>
            <li className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              Collaboration
            </li>
            <li className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              Project management
            </li>
            <li className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              Case management
            </li>
            <li className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              Process management
            </li>
            <li className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              Workflow management
            </li>
            <li className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              Team management
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const PricingSection: React.FC = () => {
  const monthlyPlans = [
    { iconSrc: "/assets/images/icons/price-icon1.svg", planName: "Basic Plan", price: "$1599.00", isPopular: false },
    { iconSrc: "/assets/images/icons/price-icon2.svg", planName: "Standard Plan", price: "$1799.00", isPopular: true },
    { iconSrc: "/assets/images/icons/price-icon3.svg", planName: "Premium Plan", price: "$1999.00", isPopular: false },
  ];

  const yearlyPlans = [
    { iconSrc: "/assets/images/icons/price-icon1.svg", planName: "Basic Plan", price: "$1599.00", isPopular: false },
    { iconSrc: "/assets/images/icons/price-icon2.svg", planName: "Standard Plan", price: "$1799.00", isPopular: true },
    { iconSrc: "/assets/images/icons/price-icon3.svg", planName: "Premium Plan", price: "$1999.00", isPopular: false },
  ];

  return (
    <section className="pricing padding-y-120 position-relative z-index-1">
      <img src="/assets/images/shapes/element1.png" alt="" className="element one" />
      <img src="/assets/images/gradients/pricing-gradient-bg.png" alt="" className="bg--gradient" />
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner w-lg">
            <h3 className="section-heading__title">Our Best Pricing Plan</h3>
            <p className="section-heading__desc">Every month we pick some best products for you. This month's best web themes &amp; templates have arrived, chosen by our content specialists.</p>
          </div>
          <div className="pricing-tabs">
            <ul className="nav tab-gradient nav-pills mb-0" id="pills-tab-pricing" role="tablist">
              <li className="nav-item" role="presentation">
                <button className="nav-link pill active" id="pills-monthly-tab" data-bs-toggle="pill" data-bs-target="#pills-monthly" type="button" role="tab" aria-controls="pills-monthly" aria-selected="true">monthly</button>
              </li>
              <li className="nav-item" role="presentation">
                <button className="nav-link pill" id="pills-yearly-tab" data-bs-toggle="pill" data-bs-target="#pills-yearly" type="button" role="tab" aria-controls="pills-yearly" aria-selected="false">yearly</button>
              </li>
            </ul>
          </div>
        </div>
        <div className="tab-content" id="pills-tab-pricingContent">
          <div className="tab-pane fade show active" id="pills-monthly" role="tabpanel" aria-labelledby="pills-monthly-tab" tabIndex={0}>
            <div className="row gy-4">
              {monthlyPlans.map((plan, index) => (
                <PricingItem key={index} {...plan} />
              ))}
            </div>
          </div>
          <div className="tab-pane fade" id="pills-yearly" role="tabpanel" aria-labelledby="pills-yearly-tab" tabIndex={0}>
            <div className="row gy-4">
              {yearlyPlans.map((plan, index) => (
                <PricingItem key={index} {...plan} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
