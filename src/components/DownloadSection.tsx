import React from 'react';
import DownloadItem from './DownloadItem';

const DownloadSection: React.FC = () => {
  return (
    <div className="row gy-4">
      <div className="col-lg-12">
        <div className="search-box">
          <input type="text" className="common-input common-input--lg pill border border-gray-five" placeholder="Search Your Downloads" />
          <button type="submit" className="btn btn-main btn-icon icon border-0"><img src="/assets/images/icons/search.svg" alt="" /></button>
        </div>
      </div>
      <div className="col-lg-12">
        <div className="download-wrapper bg-white border border-gray-five">
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected1.png"
            title="CityScape - Real Estate HTML Template"
            licenseText="Tools License"
            checkboxId="notifiedd"
            notifiedLabel="Get notified by email if this item is updated"
            stars={5}
          />
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected2.png"
            title="FixTurbo - Car Repairing HTML Template"
            licenseText="Tools License"
            checkboxId="notified"
            notifiedLabel="Get notified by email if this item is updated"
            stars={5}
          />
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected1.png"
            title="CityScape - Real Estate HTML Template"
            licenseText="Tools License"
            checkboxId="notifiedddd"
            notifiedLabel="Get notified by email if this item is updated"
            stars={5}
          />
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected2.png"
            title="FixTurbo - Car Repairing HTML Template"
            licenseText="Tools License"
            checkboxId="notifieds"
            notifiedLabel="Get notified by email if this item is updated"
            stars={5}
          />
        </div>
      </div>
    </div>
  );
};

export default DownloadSection;