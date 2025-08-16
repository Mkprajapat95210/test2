import React from 'react';
import Preloader from './Preloader';
import Overlay from './Overlay';
import ScrollToTop from './ScrollToTop';
import MobileMenu from './MobileMenu';
import DashboardSidebar from './DashboardSidebar';
import DashboardNav from './DashboardNav';
import SettingSection from './SettingSection';
import DashboardFooter from './DashboardFooter';

const SettingPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <div className="card common-card">
                <div className="card-body">
                  <SettingSection />
                </div>
              </div>
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default SettingPage;