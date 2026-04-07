import React, { useState } from 'react';
import './Service.css';
import logo from '../../assets/logo.jpg';
import Services_Data from '../../assets/Service_data';
import arrow_icon from '../../assets/arrow_icon.jpg';

const Service = () => {
  const [showMore, setShowMore] = useState(false);

  // Number of services to show initially
  const visibleServices = showMore
    ? Services_Data
    : Services_Data.slice(0, 3);

  return (
    <div id="service" className="service">
      <div className="service_title">
        <h1>My Services</h1>
        <img src={logo} alt="Theme Pattern" />
      </div>

      <div className="service_container">
        {visibleServices.map((service, index) => (
          <div key={`${service.ser_No}-${index}`} className="service_card">
            <h3>{service.ser_No}</h3>
            <h2>{service.ser_name}</h2>
            <p>{service.ser_desc}</p>
            <div className="services_readmore">
              <p>Read more</p>
              <img src={arrow_icon} alt="arrow icon" />
            </div>
          </div>
        ))}
      </div>

      {/* SHOW MORE BUTTON */}
      <div className="show_more_wrapper">
        <button
          className="show_more_btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? 'Show Less ←' : 'Show More →'}
        </button>
      </div>
    </div>
  );
};

export default Service;