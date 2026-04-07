import React from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <div className="hero-container">
        <img
          src={profile_img}
          alt="Yoseph Simeneh"
          className="hero-profile-img"
        />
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
