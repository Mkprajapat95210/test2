import React from 'react';
import DashboardWidget from './DashboardWidget';

const DashboardWidgetsSection: React.FC = () => {
  return (
    <div className="dashboard-body__item">
      <div className="row gy-4">
        <DashboardWidget
          shapeOne="/assets/images/shapes/widget-shape1.png"
          shapeTwo="/assets/images/shapes/widget-shape2.png"
          icon="/assets/images/icons/dashboard-widget-icon1.svg"
          number="2M+"
          text="Total Products"
          chartIcon="/assets/images/icons/chart-icon.svg"
        />
        <DashboardWidget
          shapeOne="/assets/images/shapes/widget-shape1.png"
          shapeTwo="/assets/images/shapes/widget-shape2.png"
          icon="/assets/images/icons/dashboard-widget-icon2.svg"
          number="$5289.00"
          text="Total Earnings"
          chartIcon="/assets/images/icons/chart-icon.svg"
        />
        <DashboardWidget
          shapeOne="/assets/images/shapes/widget-shape1.png"
          shapeTwo="/assets/images/shapes/widget-shape2.png"
          icon="/assets/images/icons/dashboard-widget-icon3.svg"
          number="5,2458"
          text="Total Downloads"
          chartIcon="/assets/images/icons/chart-icon.svg"
        />
        <DashboardWidget
          shapeOne="/assets/images/shapes/widget-shape1.png"
          shapeTwo="/assets/images/shapes/widget-shape2.png"
          icon="/assets/images/icons/dashboard-widget-icon4.svg"
          number="2,589"
          text="Total Sales"
          chartIcon="/assets/images/icons/chart-icon.svg"
        />
      </div>
    </div>
  );
};

export default DashboardWidgetsSection;