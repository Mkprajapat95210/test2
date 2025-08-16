import React from 'react';
import EarningCard from './EarningCard';
import DashboardCard from './DashboardCard';
import CountryList from './CountryList';
import EarningTable from './EarningTable';

const EarningSection: React.FC = () => {
  const countries = [
    { flag: "/assets/images/thumbs/flag1.png", name: "United States", amount: "$58.00" },
    { flag: "/assets/images/thumbs/flag2.png", name: "Maxico", amount: "$69.00" },
    { flag: "/assets/images/thumbs/flag3.png", name: "Brazil", amount: "$120.00" },
    { flag: "/assets/images/thumbs/flag4.png", name: "Canada", amount: "$25.00" },
    { flag: "/assets/images/thumbs/flag5.png", name: "Ireland", amount: "$85.00" },
    { flag: "/assets/images/thumbs/flag6.png", name: "Newzealand", amount: "$99.00" },
    { flag: "/assets/images/thumbs/flag7.png", name: "Spain", amount: "$89.00" },
    { flag: "/assets/images/thumbs/flag8.png", name: "Turkey", amount: "$72.00" },
    { flag: "/assets/images/thumbs/flag9.png", name: "Italy", amount: "$465.00" },
    { flag: "/assets/images/thumbs/flag10.png", name: "Argentina", amount: "$45.00" },
    { flag: "/assets/images/thumbs/flag11.png", name: "Maxico", amount: "$42.00" },
    { flag: "/assets/images/thumbs/flag12.png", name: "Newzealand", amount: "$89.00" }
  ];

  const earningTableData = [
    { date: "Friday", itemSalesCount: 2, earning: "$5.31" },
    { date: "Saturday", itemSalesCount: 6, earning: "$30.62" },
    { date: "Sunday", itemSalesCount: 10, earning: "$100.34" },
    { date: "Monday", itemSalesCount: 1, earning: "$21.24" },
    { date: "Tuesday", itemSalesCount: 3, earning: "$32.56" },
    { date: "Wednesday", itemSalesCount: 1, earning: "$5.15" }
  ];

  return (
    <div className="card common-card">
      <div className="card-body">
        <div className="row gy-4">
          <div className="col-lg-4 col-sm-6">
            <EarningCard
              title="Procuring This Month"
              text="Sales earnings this month (March), after associated author fees, & before taxes:"
              amount="$6422"
              bottomText="All out Procuring after purchaser charge"
            />
          </div>
          <div className="col-lg-4 col-sm-6">
            <EarningCard
              title="Your Balance"
              amount="$6422"
              bottomText="Your Total Blance"
            />
          </div>
          <div className="col-lg-4 col-sm-6">
            <EarningCard
              title="Absolute Worth of Your Deals."
              text="Total Value of your sales, before taxes:"
              amount="$6422"
              bottomText="Total Value of Sale Before Fee"
            />
          </div>

          <div className="col-lg-8">
            <DashboardCard title="Item Sales">
              <div id="earningChart"></div>
            </DashboardCard>
          </div>
          <div className="col-lg-4">
            <DashboardCard title="Top Countries">
              <CountryList countries={countries} />
            </DashboardCard>
          </div>

          <div className="col-lg-12">
            <EarningTable data={earningTableData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningSection;