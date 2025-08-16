import React from 'react';

interface PaymentSelectCardProps {
  id: string;
  name: string;
  description: string;
  logoSrc: string;
}

const PaymentSelectCard: React.FC<PaymentSelectCardProps> = ({ id, name, description, logoSrc }) => {
  return (
    <div className="payment-select-card mb-4">
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-3">
          <div className="common-check common-radio mb-0">
            <input className="form-check-input" type="radio" name="radio" id={id} />
            <label className="form-check-label" htmlFor={id} />
          </div>
          <div className="">
            <h6 className="font-16 mb-0">{name}</h6>
            <p className="font-14">{description}</p>
          </div>
        </div>
        <div className="payment-select-card__logo">
          <img src={logoSrc} alt="" />
        </div>
      </div>
    </div>
  );
};

export default PaymentSelectCard;