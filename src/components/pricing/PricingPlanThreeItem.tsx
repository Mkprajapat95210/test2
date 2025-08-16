import React from 'react';

interface PricingPlanThreeItemProps {
  iconSrc: string;
  title: string;
  price: string;
  perUnit: string;
  description: string;
  isPopular?: boolean;
}

const PricingPlanThreeItem: React.FC<PricingPlanThreeItemProps> = ({ iconSrc, title, price, perUnit, description, isPopular = false }) => {
  return (
    <div className="pricing-plan-three-item hover-bg-main">
      <img src="/assets/images/gradients/price-hover-bg.png" alt="" className="hover-bg" />
      {isPopular && <span className="popular-badge ">Popular</span>}
      {!isPopular && <span className="popular-badge d-none"></span>}
      <div className="pricing-plan-three-item__top flx-align gap-3">
        <span className="pricing-plan-three-item__icon">
          <img src={iconSrc} alt="" />
        </span>
        <h6 className="pricing-plan-three-item__title mb-0 mt-2 fw-500">{title}</h6>
      </div>
      <div className="pricing-plan-three-item__content">
        <h5 className="pricing-plan-three-item__price mb-0"> {price} <span className="text font-14 text-body font-body fw-300">{perUnit}</span> </h5>
        <p className="pricing-plan-three-item__desc mt-32 fw-300">{description}</p>
      </div>
      <div className="pricing-plan-three-item__lists">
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
      <a href="#" className="btn btn-outline-light mt-32 w-100 fw-400">Get Started</a>
    </div>
  );
};

export default PricingPlanThreeItem;