import React from 'react';
import Preloader from './components/Preloader';
import Overlay from './components/Overlay';
import ScrollToTop from './components/ScrollToTop';
import MobileMenu from './components/MobileMenu';
import DashboardSidebar from './components/DashboardSidebar';
import DashboardNav from './components/DashboardNav';
import DashboardFooter from './components/DashboardFooter';
import DownloadSection from './components/DownloadSection';

const DownloadPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <MobileMenu />
      <ScrollToTop />
      
      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <DownloadSection />
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default DownloadPage;