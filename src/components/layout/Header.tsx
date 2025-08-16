import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="header bg-transparent">
      <div className="container container-full">
        <nav className="header-inner flx-between">
          <div className="logo">
            <Link to="/home-one" className="link white-version">
              <img src="/assets/images/logo/logo-two.png" alt="Logo" />
            </Link>
            <Link to="/home-one" className="link dark-version">
              <img src="/assets/images/logo/white-logo.png" alt="" />
            </Link>
          </div>
          <div className="header-menu d-lg-block d-none">
            <ul className="nav-menu flx-align ">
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
          </div>
          <div className="header-right flx-align">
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
              <Link to="/register" className="btn btn-main btn-lg-icon">
                Get Started
                <span className="icon-right icon">
                  <img src="/assets/images/icons/arrow-right-white.svg" alt="" />
                </span>
              </Link>
            </div>
            <button type="button" className="toggle-mobileMenu d-lg-none"> <i className="las la-bars"></i> </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;