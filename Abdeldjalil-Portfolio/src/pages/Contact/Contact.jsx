import { useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const CONTACT_EMAIL = "jalilbelkasmi4@gmail.com";
const linkStyle = { color: "inherit", textDecoration: "none" };

function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSending(true);
    setStatus("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          message: String(formData.get("message") ?? ""),
          _subject: "New portfolio contact message",
        }),
      });
      const result = await response.json();

      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || "FormSubmit did not accept the message.");
      }

      form.reset();
      setStatus("Thank you! Your message has been sent.");
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus(`Sorry, your message could not be sent. Please email me directly at ${CONTACT_EMAIL}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="contact scroll-reveal" id="contact">

      <div className="title">
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        {/* LEFT INFO */}

        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            If you want to work together or have any question,
            feel free to contact me.
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon" />
            <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>{CONTACT_EMAIL}</a>
          </div>

          <div className="info-item">
            <FaPhone className="contact-icon" />
            <a href="tel:+213656112826" style={linkStyle}>+213 6 56 11 28 26</a>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon" />
            <span>Algeria</span>
          </div>

        </div>

        {/* RIGHT FORM */}

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            autoComplete="name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            autoComplete="email"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            required
          ></textarea>

          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>

          <p className="form-status" role="status" aria-live="polite">
            {status}
          </p>
        </form>

      </div>

    </div>
  );

}

export default Contact;