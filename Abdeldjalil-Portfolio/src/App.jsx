import { useEffect } from "react"
import Header from "./components/Header"

import Hero from "./pages/Hero/Hero"
import About from "./pages/About/About"
import Project from "./pages/Project/Project"
import Services from "./pages/Services/Services"
import Contact from "./pages/Contact/Contact"
import Footer from "./pages/Footer/Footer"

function App() {
  useEffect(() => {
    const sections = document.querySelectorAll(".scroll-reveal")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reducedMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" })

    sections.forEach((section) => observer.observe(section))

    let frameId = 0
    const stopScroll = () => {
      window.cancelAnimationFrame(frameId)
      frameId = 0
    }

    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = event.target.closest?.('a[href^="#"]')
      if (!anchor) return

      const hash = anchor.getAttribute("href")
      const target = document.getElementById(hash.slice(1))
      if (!target) return

      event.preventDefault()
      stopScroll()
      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash)
      }

      const headerBottom = document.querySelector(".header")?.getBoundingClientRect().bottom ?? 0
      const start = window.scrollY
      const end = Math.max(0, start + target.getBoundingClientRect().top - headerBottom - 20)
      const duration = 550
      let startTime

      const animate = (time) => {
        startTime ??= time
        const progress = Math.min((time - startTime) / duration, 1)
        const eased = progress < 0.5
          ? 4 * progress ** 3
          : 1 - (-2 * progress + 2) ** 3 / 2

        window.scrollTo(0, start + (end - start) * eased)

        if (progress < 1) {
          frameId = window.requestAnimationFrame(animate)
        } else {
          frameId = 0
        }
      }

      frameId = window.requestAnimationFrame(animate)
    }

    document.addEventListener("click", handleAnchorClick)
    window.addEventListener("wheel", stopScroll, { passive: true })
    window.addEventListener("touchstart", stopScroll, { passive: true })

    return () => {
      observer.disconnect()
      stopScroll()
      document.removeEventListener("click", handleAnchorClick)
      window.removeEventListener("wheel", stopScroll)
      window.removeEventListener("touchstart", stopScroll)
    }
  }, [])

  return (
    <>
      <Header />

      <Hero />
      <About />
      <Project />
      <Services />
      <Contact />
      <Footer />
    </>
  )
}

export default App