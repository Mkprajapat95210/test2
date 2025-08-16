interface Country {
  flag: string;
  name: string;
  amount: string;
}

interface CountryListProps {
  countries: Country[];
}

const CountryList: React.FC<CountryListProps> = ({ countries }) => {
  return (
    <ul className="country-list">
      {countries.map((country, index) => (
        <li className="country-list__item flx-between gap-2" key={index}>
          <div className="country-list__content flx-align gap-2">
            <span className="country-list__flag"><img src={country.flag} alt="" /></span>
            <span className="country-list__name">{country.name}</span>
          </div>
          <span className="country-list__amount">{country.amount}</span>
        </li>
      ))}
    </ul>
  );
};

export default CountryList;