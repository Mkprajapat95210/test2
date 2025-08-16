import React from 'react';

interface DashboardCardProps {
  title: string;
  children: React.ReactNode;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, children }) => {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card__header">
        <h6 className="dashboard-card__title mb-0">{title}</h6>
      </div>
      {children}
    </div>
  );
};

export default DashboardCard;