import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container container-full">
        <nav className="header-inner flx-between">
          <div className="logo">
            <Link to="/" className="link white-version">
              <img src="/assets/images/logo/logo.png" alt="Logo" />
            </Link>
            <Link to="/" className="link dark-version">
              <img src="/assets/images/logo/white-logo.png" alt="Logo" />
            </Link>
          </div>
          <div className="header-menu d-lg-block d-none">
            <ul className="nav-menu flx-align ">
              <li className="nav-menu__item has-submenu">
                <a href="javascript:void(0)" className="nav-menu__link">Home</a>
                <ul className="nav-submenu">
                  <li className="nav-submenu__item">
                    <Link to="/" className="nav-submenu__link"> Home One</Link>
                  </li>
                  <li className="nav-submenu__item">
                    <Link to="/home-two" className="nav-submenu__link"> Home Two</Link>
                  </li>
                  <li className="nav-submenu__item">
                    <Link to="/home-three" className="nav-submenu__link"> Home Three</Link>
                  </li>
                </ul>
              </li>
              <li className="nav-menu__item has-submenu">
                <a href="javascript:void(0)" className="nav-menu__link">Products</a>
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
                <a href="javascript:void(0)" className="nav-menu__link">Pages</a>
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
                <a href="javascript:void(0)" className="nav-menu__link">Blog</a>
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
          </div>
          <div className="header-right flx-align">
            <Link to="/cart" className="header-right__button cart-btn position-relative">
              <img src="/assets/images/icons/cart.svg" alt="" className="white-version" />
              <img src="/assets/images/icons/cart-white.svg" alt="" className="dark-version" />
              <span className="qty-badge font-12">0</span>
            </Link>
            <div className="theme-switch-wrapper position-relative">
              <label className="theme-switch" htmlFor="checkbox">
                <input type="checkbox" className="d-none" id="checkbox" />
                <span className="slider text-black header-right__button white-version">
                  <img src="/assets/images/icons/sun.svg" alt="" />
                </span>
                <span className="slider text-black header-right__button dark-version">
                  <img src="/assets/images/icons/moon.svg" alt="" />
                </span>
              </label>
            </div>
            <div className="header-right__inner gap-3 flx-align d-lg-flex d-none">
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
            <button type="button" className="toggle-mobileMenu d-lg-none"> <i className="las la-bars"></i> </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;