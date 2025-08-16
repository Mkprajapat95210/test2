import React from 'react';
import { Link } from 'react-router-dom';

const MobileMenu: React.FC = () => {
  return (
    <div className="mobile-menu d-lg-none d-block">
      <button type="button" className="close-button"> <i className="las la-times"></i> </button>
      <div className="mobile-menu__inner">
        <Link to="/" className="mobile-menu__logo">
          <img src="/assets/images/logo/logo.png" alt="Logo" className="white-version" />
          <img src="/assets/images/logo/white-logo-two.png" alt="Logo" className="dark-version" />
        </Link>
        <div className="mobile-menu__menu">
          <ul className="nav-menu flx-align nav-menu--mobile">
            <li className="nav-menu__item has-submenu">
              <a href="#" onClick={(e) => e.preventDefault()} className="nav-menu__link">Home</a>
              <ul className="nav-submenu">
                <li className="nav-submenu__item">
                  <Link to="/home-one" className="nav-submenu__link"> Home One</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/home-two" className="nav-submenu__link"> Home Two</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/" className="nav-submenu__link"> Home Three</Link>
                </li>
              </ul>
            </li>
            <li className="nav-menu__item has-submenu">
              <a href="#" onClick={(e) => e.preventDefault()} className="nav-menu__link">Products</a>
              <ul className="nav-submenu">
                <li className="nav-submenu__item">
                  <Link to="/all-product" className="nav-submenu__link"> All Products</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/product-details" className="nav-submenu__link"> Product Details</Link>
                </li>
              </ul>
            </li>
            <li className="nav-menu__item has-submenu">
              <a href="#" onClick={(e) => e.preventDefault()} className="nav-menu__link">Pages</a>
              <ul className="nav-submenu">
                <li className="nav-submenu__item">
                  <Link to="/profile" className="nav-submenu__link"> Profile</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/cart" className="nav-submenu__link"> Shopping Cart</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/cart-personal" className="nav-submenu__link"> Mailing Address</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/cart-payment" className="nav-submenu__link"> Payment Method</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/cart-thank-you" className="nav-submenu__link"> Preview Order</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/dashboard" className="nav-submenu__link"> Dashboard</Link>
                </li>
              </ul>
            </li>
            <li className="nav-menu__item has-submenu">
              <a href="#" onClick={(e) => e.preventDefault()} className="nav-menu__link">Blog</a>
              <ul className="nav-submenu">
                <li className="nav-submenu__item">
                  <Link to="/blog" className="nav-submenu__link"> Blog</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/blog-details" className="nav-submenu__link"> Blog Details</Link>
                </li>
                <li className="nav-submenu__item">
                  <Link to="/blog-details-sidebar" className="nav-submenu__link"> Blog Details Sidebar</Link>
                </li>
              </ul>
            </li>
            <li className="nav-menu__item">
              <Link to="/contact" className="nav-menu__link">Contact</Link>
            </li>
          </ul>
          <div className="header-right__inner d-lg-none my-3 gap-1 d-flex flx-align">
            <Link to="/register" className="btn btn-main pill">
              <span className="icon-left icon">
                <img src="/assets/images/icons/user.svg" alt="" />
              </span>Create Account
            </Link>
            <div className="language-select flx-align select-has-icon">
              <img src="/assets/images/icons/globe.svg" alt="" className="globe-icon white-version" />
              <img src="/assets/images/icons/globe-white.svg" alt="" className="globe-icon dark-version" />
              <select className="select py-0 ps-2 border-0 fw-500">
                <option value="1">Eng</option>
                <option value="2">Bn</option>
                <option value="3">Eur</option>
                <option value="4">Urd</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;