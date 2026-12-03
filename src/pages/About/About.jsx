import { useState } from "react";
import "./About.css";
import Skills from "./Skills";

function About() {

  const [flip, setFlip] = useState(false);

  return (
    <div className="about scroll-reveal" id="about">

      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">

        <div
          className="photo-card"
          onClick={() => setFlip(!flip)}
        >

          <div className={flip ? "photo-inner flip" : "photo-inner"}>

            {/* FRONT IMAGE */}

            <div className="photo-front">
              <img src={`${import.meta.env.BASE_URL}img3.webp`} alt="Abdeldjalil Avatar" />
            </div>

            {/* BACK IMAGE */}

            <div className="photo-back">
              <img src={`${import.meta.env.BASE_URL}img4.webp`} alt="Abdeldjalil Samurai" />
            </div>

          </div>

        </div>

        <div className="text-about">
          <p>
            Hi, I’m Abdeldjalil, an AI developer and computer science student passionate about machine learning and 
            intelligent systems. I build hands-on projects that turn data into useful solutions, exploring model development, 
            experimentation, and practical AI applications. I enjoy understanding how algorithms work, evaluating their 
            performance, and turning ideas into reliable tools. I’m always learning and strengthening my skills in 
            machine learning, deep learning, and modern AI technologies.
            My goal is to create useful products that solve real problems with AI.
          </p>
        </div>

      </div>

      <Skills />

    </div>
  );
}

export default About;