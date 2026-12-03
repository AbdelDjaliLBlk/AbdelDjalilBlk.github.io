import { useState } from "react";
import "./Hero.css";

export default function Hero() {
  const [isSamurai, setIsSamurai] = useState(false);
  const base = import.meta.env.BASE_URL;

  const toggleAvatar = () => setIsSamurai((value) => !value);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleAvatar();
    }
  };

  return (
    <div className="hero" id="hero">
      <div className="hero-center">
        <h1 className="hero-title">I&apos;m Abdeldjalil</h1>

        <div
          className="hero-card"
          role="button"
          tabIndex={0}
          aria-pressed={isSamurai}
          aria-label="Switch between avatar and samurai"
          title="Click to switch avatar"
          onClick={toggleAvatar}
          onKeyDown={handleKeyDown}
        >
          <div className={isSamurai ? "hero-card-inner flip" : "hero-card-inner"}>

            {/* FRONT IMAGE */}
            <div className="hero-card-front">
              <img src={`${base}img3.webp`} alt="Abdeldjalil Avatar" fetchPriority="high" />
            </div>

            {/* BACK IMAGE */}
            <div className="hero-card-back">
              <img src={`${base}img4.webp`} alt="Abdeldjalil Samurai" />
            </div>

          </div>
        </div>

        <div className="buttn">
          <a
            href="https://drive.google.com/uc?export=download&id=1dt3W7UrptMpVzgW-RCBhz1t7q7RyDu2S"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </a>
          <a href="#project">View My Work</a>
        </div>
      </div>
    </div>
  );
}
