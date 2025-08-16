import React from 'react';
import CountryListItem from './CountryListItem';

const ProfileEarning: React.FC = () => {
  return (
    <div className="row gy-4">
      <div className="col-lg-4 col-sm-6">
        <div className="earning-card position-relative z-index-1">
          <img src="/assets/images/gradients/testimonial-bg.png" alt="" className="hover-bg visible opacity-100" />
          <div>
            <h6 className="earning-card__title font-body font-16 mb-2 text-white fw-600">Procuring This Month</h6>
            <p className="earning-card__text font-14  text-white fw-200">Sales earnings this month (March), after associated author fees, & before taxes:</p>
          </div>
          <div>
            <h5 className="earning-card__amount mb-1 mt-3 pt-3 border-top text-white">$6422</h5>
            <p className="earning-card__text font-14  text-white fw-200">All out Procuring after purchaser charge</p>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-sm-6">
        <div className="earning-card position-relative z-index-1">
          <img src="/assets/images/gradients/testimonial-bg.png" alt="" className="hover-bg visible opacity-100" />
          <div>
            <h6 className="earning-card__title font-body font-16 mb-2 text-white fw-600">Your Balance</h6>
          </div>
          <div>
            <h5 className="earning-card__amount mb-1 mt-3 pt-3 border-top text-white">$6422</h5>
            <p className="earning-card__text font-14  text-white fw-200">Your Total Blance</p>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-sm-6">
        <div className="earning-card position-relative z-index-1">
          <img src="/assets/images/gradients/testimonial-bg.png" alt="" className="hover-bg visible opacity-100" />
          <div>
            <h6 className="earning-card__title font-body font-16 mb-2 text-white fw-600">Absolute Worth of Your Deals.</h6>
            <p className="earning-card__text font-14  text-white fw-200">Total Value of your sales, before taxes: </p>
          </div>
          <div>
            <h5 className="earning-card__amount mb-1 mt-3 pt-3 border-top text-white">$6422</h5>
            <p className="earning-card__text font-14  text-white fw-200">Total Value of Sale Before Fee</p>
          </div>
        </div>
      </div>

      <div className="col-lg-8">
        <div className="dashboard-card">
          <div className="dashboard-card__header">
            <h6 className="dashboard-card__title mb-0">Item Sales</h6>
          </div>
          <div id="earningChart" />
        </div>
      </div>
      <div className="col-lg-4">
        <div className="dashboard-card">
          <div className="dashboard-card__header">
            <h6 className="dashboard-card__title mb-0">Top Countries</h6>
          </div>
          <ul className="country-list">
            <CountryListItem flagSrc="/assets/images/thumbs/flag1.png" name="United States" amount="$58.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag2.png" name="Maxico" amount="$69.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag3.png" name="Brazil" amount="$120.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag4.png" name="Canada" amount="$25.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag5.png" name="Ireland" amount="$85.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag6.png" name="Newzealand" amount="$99.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag7.png" name="Spain" amount="$89.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag8.png" name="Turkey" amount="$72.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag9.png" name="Italy" amount="$465.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag10.png" name="Argentina" amount="$45.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag11.png" name="Maxico" amount="$42.00" />
            <CountryListItem flagSrc="/assets/images/thumbs/flag12.png" name="Newzealand" amount="$89.00" />
          </ul>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card common-card border shadow-none border-gray-five">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table text-body mt--24">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Item Sales Count</th>
                    <th>Earning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td> Friday</td>
                    <td> 2</td>
                    <td> $5.31</td>
                  </tr>
                  <tr>
                    <td> Saturday</td>
                    <td> 6</td>
                    <td> $30.62</td>
                  </tr>
                  <tr>
                    <td> Sunday</td>
                    <td> 10</td>
                    <td> $100.34</td>
                  </tr>
                  <tr>
                    <td> Monday</td>
                    <td> 1</td>
                    <td> $21.24</td>
                  </tr>
                  <tr>
                    <td> Tuesday</td>
                    <td> 3</td>
                    <td> $32.56</td>
                  </tr>
                  <tr>
                    <td> Wednesday</td>
                    <td> 1</td>
                    <td> $5.15</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEarning;