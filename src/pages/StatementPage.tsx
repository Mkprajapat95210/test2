import React from 'react';
import Preloader from './components/Preloader';
import ScrollToTop from './components/ScrollToTop';
import MobileMenu from './components/MobileMenu';
import DashboardSidebar from './components/DashboardSidebar';
import DashboardNav from './components/DashboardNav';
import StatementSection from './components/StatementSection';
import DashboardFooter from './components/DashboardFooter';

const StatementPage: React.FC = () => {
  return (
    <>
      <Preloader />

      <div className="overlay"></div>

      <div className="side-overlay"></div>

      <ScrollToTop />

      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />

          <div className="dashboard-body">
            <DashboardNav />

            <div className="dashboard-body__content">
              <StatementSection />
            </div>

            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default StatementPage;