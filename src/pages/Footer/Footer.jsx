import "./Footer.css"
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Footer(){

  return(

    <footer className="footer">

      <div className="footer-container">

        <p>© 2026 Abdeldjalil Belkasmi</p>

        <div className="social-icons">

          <a href="https://github.com/AbdelDjalilBlk" target="_blank" rel="noopener noreferrer">
            <FaGithub/>
          </a>
          <a href="https://www.linkedin.com/in/jalil-belkasmi-4464ab2ab/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin/>
          </a>
          <a href="https://www.instagram.com/abdeldjalil_blk/" target="_blank" rel="noopener noreferrer">
            <FaInstagram/>
          </a>

        </div>

      </div>

    </footer>

  )

}

export default Footer;