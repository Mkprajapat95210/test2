import React from 'react';

interface SalesRowProps {
  date: string;
  itemSales: number;
  earning: string;
}

const SalesRow: React.FC<SalesRowProps> = ({ date, itemSales, earning }) => (
  <tr>
    <td> {date}</td>
    <td> {itemSales}  </td>
    <td>{earning}</td>
  </tr>
);

const SalesTable: React.FC = () => {
  return (
    <div className="dashboard-body__item">
      <div className="table-responsive">
        <table className="table style-two">
          <thead>
            <tr>
              <th>Date</th>
              <th>Item Sales</th>
              <th>Earning</th>
            </tr>
          </thead>
          <tbody>
            <SalesRow date="Saturday, 10" itemSales={2} earning="$89.00" />
            <SalesRow date="Sunday, 11" itemSales={3} earning="$150.00" />
            <SalesRow date="Monday, 12" itemSales={2} earning="$15.00" />
            <SalesRow date="Tuesday, 15" itemSales={2} earning="$25.00" />
            <SalesRow date="Wednesday, 16" itemSales={5} earning="$20.00" />
            <SalesRow date="Thursday, 17" itemSales={3} earning="$35.00" />
            <SalesRow date="Wednesday, 18" itemSales={1} earning="$15.00" />
            <SalesRow date="Thursday, 20" itemSales={5} earning="$22.00" />
            <SalesRow date="Wednesday, 22" itemSales={8} earning="$10.00" />
            <SalesRow date="Tuesday, 23" itemSales={6} earning="$125.00" />
            <SalesRow date="Wednesday, 24" itemSales={3} earning="$15.00" />
            <SalesRow date="Tuesday, 23" itemSales={9} earning="$15.00" />
            <SalesRow date="Wednesday, 24" itemSales={5} earning="$23.00" />
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesTable;