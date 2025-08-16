import React from 'react';
import PaymentMethod from './PaymentMethod';
import CardDetailsForm from './CardDetailsForm';
import { Link } from 'react-router-dom';

const CartPaymentSection: React.FC = () => {
  return (
    <section className="cart-payment padding-y-120 overflow-hidden">
      <div className="container container-two">
        <PaymentMethod />
        <CardDetailsForm />
        <div className="cart-content__bottom flx-between gap-2">
          <Link to="/cart-personal" className="btn btn-outline-light flx-align gap-2 pill btn-lg">
            <span className="icon line-height-1 font-20"><i className="las la-arrow-left" /></span>
            Back
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CartPaymentSection;