import React, { useState } from "react";
import "./About.css";

const skillsData = [
  { name: "HTML", level: "85%" },
  { name: "CSS", level: "80%" },
  { name: "Bootstrap", level: "85%" },
  { name: "Tailwind CSS", level: "90%" },
  { name: "JavaScript", level: "85%" },
  { name: "React", level: "80%" },
  { name: "Next.js", level: "75%" },
  { name: "Node.js", level: "80%" },
  { name: "Express.js", level: "80%" },
  { name: "REST APIs", level: "85%" },

  { name: "MongoDB", level: "75%" },

  { name: "Python", level: "80%" },
  { name: "Django", level: "75%" },
  { name: "Java", level: "70%" },

  { name: "Responsive Design", level: "90%" },
  { name: "Git & GitHub", level: "85%" },
];

const About = () => {
  const [showMore, setShowMore] = useState(false);

  const visibleSkills = showMore ? skillsData : skillsData.slice(0, 5);

  return (
    <div id="about" className="about">
      {/* TITLE */}
      <div className="about_title">
        <h1>About Me</h1>
      </div>

      {/* CONTENT */}
      <div className="about_sectins">
        <div className="about_left">
          <img className="about-profile-img" src="/portfolio-react/profile_img.jpg" alt="Profile Image" />       
           </div>

        <div className="about_right">
          <div className="para">
            <p>
              Hi, I’m Yoseph Simeneh, a Full Stack Developer who builds modern,
              responsive, and scalable web applications.
            </p>           
            <p>
              I specialize in turning ideas into high-performance, full-stack
              solutions using modern technologies.
            </p>
          </div>

          {/* SKILLS */}
          <div className="about_skills">
            {visibleSkills.map((skill, index) => (
              <div key={index} className="about_skill">
                <p>{skill.name}</p>
                <hr style={{ width: skill.level }} />
              </div>
            ))}
          </div>

          {/* SHOW MORE BUTTON */}
          <div
            className="about_showmore"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Show Less ▲" : "Show More ▼"}
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="about_achievements">
        <div className="about_achievement">
          <h1>2+</h1>
          <p>Years of Experience</p>
        </div>
        <hr />
        <div className="about_achievement">
          <h1>10+</h1>
          <p>Projects Completed</p>
        </div>
        <hr />
        <div className="about_achievement">
          <h1>+</h1>
          <p>Happy Clients</p>
        </div>
      </div>
    </div>
  );
};
export default About;
