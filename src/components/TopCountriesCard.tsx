import React from 'react';

interface CountryItemProps {
  flag: string;
  name: string;
  amount: string;
}

const CountryItem: React.FC<CountryItemProps> = ({ flag, name, amount }) => (
  <li className="country-list__item flx-between gap-2">
    <div className="country-list__content flx-align gap-2">
      <span className="country-list__flag"><img src={flag} alt="" /></span>
      <span className="country-list__name">{name}</span>
    </div>
    <span className="country-list__amount">{amount}</span>
  </li>
);

const TopCountriesCard: React.FC = () => {
  return (
    <div className="col-xl-4">
      <div className="dashboard-card">
        <div className="dashboard-card__header">
          <h6 className="dashboard-card__title mb-0">Top Countries</h6>
        </div>
        <ul className="country-list">
          <CountryItem flag="/assets/images/thumbs/flag1.png" name="United States" amount="$58.00" />
          <CountryItem flag="/assets/images/thumbs/flag2.png" name="Maxico" amount="$69.00" />
          <CountryItem flag="/assets/images/thumbs/flag3.png" name="Brazil" amount="$120.00" />
          <CountryItem flag="/assets/images/thumbs/flag4.png" name="Canada" amount="$25.00" />
          <CountryItem flag="/assets/images/thumbs/flag5.png" name="Ireland" amount="$85.00" />
          <CountryItem flag="/assets/images/thumbs/flag6.png" name="Newzealand" amount="$99.00" />
          <CountryItem flag="/assets/images/thumbs/flag7.png" name="Spain" amount="$89.00" />
          <CountryItem flag="/assets/images/thumbs/flag8.png" name="Turkey" amount="$72.00" />
          <CountryItem flag="/assets/images/thumbs/flag9.png" name="Italy" amount="$465.00" />
          <CountryItem flag="/assets/images/thumbs/flag10.png" name="Argentina" amount="$45.00" />
          <CountryItem flag="/assets/images/thumbs/flag11.png" name="Maxico" amount="$42.00" />
          <CountryItem flag="/assets/images/thumbs/flag12.png" name="Newzealand" amount="$89.00" />
        </ul>
      </div>
    </div>
  );
};

export default TopCountriesCard;