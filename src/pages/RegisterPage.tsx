import React from 'react';
import { Link } from 'react-router-dom';
import Preloader from './Preloader';
import Overlay from './Overlay';
import ScrollToTop from './ScrollToTop';
import MobileMenu from './MobileMenu';
import AccountSection from './AccountSection';

const RegisterPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <div className="side-overlay"></div>
      <ScrollToTop />
      <MobileMenu />
      <AccountSection />
    </>
  );
};

export default RegisterPage;