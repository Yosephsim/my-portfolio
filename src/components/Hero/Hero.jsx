import React from "react";
import "./Hero.css";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <div className="hero-container">
        <img className="hero-profile-img" src="/portfolio-react/profile_img.jpg" alt="Logo" />       

        <h1>
          <span>I'm Yoseph Simeneh,</span> Full Stack Developer based in
          Ethiopia.
        </h1>
        <p>
          I specialize in building scalable, beautiful, and user-centric web
          applications using modern technologies like React, Node.js, and
          Tailwind CSS.
        </p>
        <div className="hero-btns">
          <AnchorLink className="hero-connect-btn" offset={50} href="#contact">
            Connect with me
          </AnchorLink>
          <div className="hero-resume-btn">My Resume</div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
