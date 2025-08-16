import React from 'react';

const StatisticsCard: React.FC<{ amount: string; text: string }> = ({ amount, text }) => {
  return (
    <div className="statistics style-three position-relative start-0 top-0 bg-white text-center">
      <h5 className="statistics__amount statistics__amount-two text-heading">{amount}</h5>
      <span className="statistics__text">{text}</span>
    </div>
  );
};

export default StatisticsCard;
