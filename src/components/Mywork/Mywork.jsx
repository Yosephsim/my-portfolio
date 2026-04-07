import React, { useState } from 'react';
import './Mywork.css';
import myWork_data from '../../assets/mywork_data';
import arrow_icon from '../../assets/arrow_icon.jpg';

const Mywork = () => {
  const [showMore, setShowMore] = useState(false);

  // ✅ Show only 3 projects initially
  const visibleWorks = showMore
    ? myWork_data
    : myWork_data.slice(0, 3);

  return (
    <div id="work" className="mywork">
      {/* Title */}
      <div className="mywork_title">
        <h1>My Latest Work</h1>
      </div>

      {/* Work Cards */}
      <div className="mywork_container">
        {visibleWorks.map((work) => (
          <div key={work.w_no} className="work_card">
            <img
              src={work.w_img}
              alt={work.w_name}
              className="work_image"
            />
            <h2>{work.w_name}</h2>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      <div
        className="mywork-showmore"
        onClick={() => setShowMore(!showMore)}
      >
        <p>{showMore ? 'Show Less' : 'Show More'}</p>
        <img
          src={arrow_icon}
          alt="arrow"
          style={{
            transform: showMore ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
          }}
        />
      </div>
    </div>
  );
};

export default Mywork;