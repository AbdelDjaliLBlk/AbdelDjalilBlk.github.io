import "./Project.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import img1 from "../../assets/images/ai-document-assistant.webp";
import img2 from "../../assets/images/customer-churn-predictor.webp";
import img3 from "../../assets/images/object-detection.webp";

const GITHUB_PROFILE = "https://github.com/AbdelDjalilBlk";

// To link a project, add  github: "https://github.com/..."  (repo)
// and/or  demo: "https://..."  (live demo) to its entry below.
// Without "github" the button opens your GitHub profile; without "demo" the button is hidden.
const projects = [
  {
    title: "AI Document Q&A Assistant",
    img: img1,
    desc: "Ask questions about uploaded documents and get answers grounded in relevant passages.",
    skills: ["Python", "LLMs", "RAG"],
    github: "",
    demo: "",
  },
  {
    title: "Customer Churn Prediction",
    img: img2,
    desc: "Train and evaluate a model that estimates customer churn risk, with charts to explore its predictions.",
    skills: ["Python", "Pandas", "scikit-learn"],
    github: "",
    demo: "",
  },
  {
    title: "Computer Vision Object Detector",
    img: img3,
    desc: "Detect objects in images or video and display bounding boxes, labels, and confidence scores.",
    skills: ["Python", "YOLO", "OpenCV"],
    github: "",
    demo: "",
  },
];

export default function Project() {
  return (
    <section className="project scroll-reveal" id="project">
      <div className="title">
        <h2>AI Projects</h2>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <img src={project.img} alt={project.title} loading="lazy" />

            <h3>{project.title}</h3>
            <p>{project.desc}</p>

            <div className="project-tags">
              {project.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="btns">
              <a
                href={project.github || GITHUB_PROFILE}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub /> GitHub
              </a>

              {project.demo && (
                <a
                  href={project.demo}
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
