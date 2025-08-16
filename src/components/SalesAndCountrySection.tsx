import React from 'react';
import SalesHistoryCard from './SalesHistoryCard';
import TopCountriesCard from './TopCountriesCard';

const SalesAndCountrySection: React.FC = () => {
  return (
    <div className="dashboard-body__item">
      <div className="row gy-4">
        <SalesHistoryCard />
        <TopCountriesCard />
      </div>
    </div>
  );
};

export default SalesAndCountrySection;