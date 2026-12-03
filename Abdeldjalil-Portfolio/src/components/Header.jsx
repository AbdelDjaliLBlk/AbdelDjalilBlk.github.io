import "./Header.css"
import { useState, useEffect } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons"

function Header() {

    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header className={scrolled ? "header scroll" : "header"}>
            <a className="logo" href="#hero">Abdeldjalil</a>

            <nav className="navigation" aria-label="Main navigation">
                <ul className="links">
                    <li><a href="#hero">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#project">Project</a></li>
                    <li><a href="#serv">Services</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>

            <ul className="icons">
                <li><a href="https://github.com/AbdelDjalilBlk" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faGithub} />
                </a></li>
                <li><a href="https://www.linkedin.com/in/jalil-belkasmi-4464ab2ab" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faLinkedin} />
                </a></li>
            </ul>
        </header>
    )
}

export default Header