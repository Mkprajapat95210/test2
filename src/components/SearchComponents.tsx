import React from 'react';
import { Link } from 'react-router-dom';

const SearchBox: React.FC = () => {
  return (
    <form action="#" className="search-box style-two">
      <div className="search-box__select select-has-icon">
        <select className="form-control form-control py-0 border-0 bg-transparent">
          <option value="1" selected disabled>All Categories</option>
          <option value="2">WordPress</option>
          <option value="3">Laravel</option>
          <option value="4">PHP</option>
          <option value="5">React</option>
          <option value="6">HTML</option>
          <option value="7">Figma</option>
        </select>
      </div>
      <input type="text" className="common-input common-input--lg pill shadow-sm" placeholder="Search theme, plugins &amp; more..." />
      <button type="submit" className="btn btn-main btn-icon icon border-0">
        <img src="/assets/images/icons/search.svg" alt="" />
      </button>
    </form>
  );
};

const PopularSearch: React.FC = () => {
  return (
    <div className="popular-search d-flex align-items-start gap-3 justify-content-center">
      <h6 className="popular-search__title font-18 fw-700 mb-0 mt-1 flex-shrink-0 flx-align gap-1"> <span className="d-md-flex d-none">Popular</span> Search: </h6>
      <ul className="search-list">
        <li className="search-list__item">
          <Link to="/products" className="search-list__link font-14 text-heading">theme</Link>
        </li>
        <li className="search-list__item">
          <Link to="/products" className="search-list__link font-14 text-heading">plugins</Link>
        </li>
        <li className="search-list__item">
          <Link to="/products" className="search-list__link font-14 text-heading">ui template</Link>
        </li>
        <li className="search-list__item">
          <Link to="/products" className="search-list__link font-14 text-heading">mobile app</Link>
        </li>
        <li className="search-list__item">
          <Link to="/products" className="search-list__link font-14 text-heading">html template</Link>
        </li>
        <li className="search-list__item">
          <Link to="/products" className="search-list__link font-14 text-heading">dashboard</Link>
        </li>
      </ul>
    </div>
  );
};

export { SearchBox, PopularSearch };
