import React from 'react';
import Preloader from './Preloader';
import Overlay from './Overlay';
import ScrollToTop from './ScrollToTop';
import MobileMenu from './MobileMenu';
import DashboardSidebar from './DashboardSidebar';
import DashboardNav from './DashboardNav';
import WelcomeBalance from './WelcomeBalance';
import DashboardWidgetsSection from './DashboardWidgetsSection';
import SalesAndCountrySection from './SalesAndCountrySection';
import SalesTable from './SalesTable';
import DashboardFooter from './DashboardFooter';

const DashboardPage: React.FC = () => {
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
              <WelcomeBalance />

              <div className="dashboard-body__item-wrapper">
                <DashboardWidgetsSection />
                <SalesAndCountrySection />
                <SalesTable />
              </div>
            </div>

            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default DashboardPage;