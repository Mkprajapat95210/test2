import React from 'react';

const PaymentMethod: React.FC = () => {
  const paymentMethods = [
    { id: "payment1", img: "/assets/images/thumbs/payment-method1.png" },
    { id: "payment2", img: "/assets/images/thumbs/payment-method2.png" },
    { id: "payment3", img: "/assets/images/thumbs/payment-method3.png" },
    { id: "payment4", img: "/assets/images/thumbs/payment-method4.png" },
    { id: "payment5", img: "/assets/images/thumbs/payment-method5.png" },
    { id: "payment6", img: "/assets/images/thumbs/payment-method6.png" },
    { id: "payment7", img: "/assets/images/thumbs/payment-method7.png" },
    { id: "payment8", img: "/assets/images/thumbs/payment-method8.png" },
    { id: "payment9", img: "/assets/images/thumbs/payment-method9.png" },
    { id: "payment10", img: "/assets/images/thumbs/payment-method10.png" },
    { id: "payment11", img: "/assets/images/thumbs/payment-method11.png" },
    { id: "payment12", img: "/assets/images/thumbs/payment-method12.png" },
    { id: "payment13", img: "/assets/images/thumbs/payment-method13.png" },
  ];

  return (
    <div className="payment-method">
      <h5 className="payment-method__title mb-4">Payment Method</h5>
      <div className="payment-method__slider arrow-sm">
        {paymentMethods.map((method) => (
          <div className="payment-method__item" key={method.id}>
            <input className="form-check-input" type="radio" name="payment" id={method.id} hidden />
            <label className="form-check-label" htmlFor={method.id}>
              <img src={method.img} alt="" />
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethod;