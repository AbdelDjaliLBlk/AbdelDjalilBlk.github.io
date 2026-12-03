import "./Services.css";
import { FaBrain, FaRobot, FaEye } from "react-icons/fa";

function Services() {
  return (
    <div className="services scroll-reveal" id="serv">
      <div className="title">
        <h2>AI Services</h2>
      </div>

      <div className="services-container">
        <div className="service-card">
          <FaBrain className="service-icon" />
          <h3>Machine Learning</h3>
          <p>
            Developing models that learn from data to recognize patterns, make
            predictions, and solve practical problems.
          </p>
        </div>

        <div className="service-card">
          <FaRobot className="service-icon" />
          <h3>Generative AI &amp; LLMs</h3>
          <p>
            Exploring language models to create AI assistants and tools for text
            generation, question answering, and automation.
          </p>
        </div>

        <div className="service-card">
          <FaEye className="service-icon" />
          <h3>Computer Vision</h3>
          <p>
            Building AI projects that help computers interpret images and
            recognize objects, features, and visual patterns.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services;