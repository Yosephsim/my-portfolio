import React from "react";
import "./Footer.css";
import logo from "../../assets/logo.jpg";
import user_icon from "../../assets/user_icon.jpg";
const footer = () => {
  return (
    <div className="footer">
      <div className="footer_top">
        <div className="footer_top_left">
          <img src={logo} alt="Logo" />
          <p>I am full stack developer from,Addis Abebe, Ethiopia</p>
        </div>
        <div className="footer_top_right">
          <div className="footer_email_input">
            <img src={user_icon} alt="User Icon" />
            <input type="email" placeholder="Enter your Email" />
          </div>
          <div className="footer_subscribe">Subscribe</div>
        </div>
      </div>
      <hr />
      <div className="footer_bottom">
        <p className="footer_bottom-left">
          &copy; 2025 Yoseph Simeneh. All Rights Reserved.
        </p>
        <div className="footer_bottom_right">
          <p>Term of Services </p>
          <p>Privacy Policy</p>
          <p>Connect With Me</p>
        </div>
      </div>
    </div>
  );
};

export default footer;
