import { useState } from "react";
import "./StaticPages.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const [name, value] = e.target
    setForm({ ...form, [name]: value });
  };

  return (
    <main className="static-page page-enter">
      <div className="static-inner">
        <p className="static-label">Get in Touch</p>
        <h1 className="static-title">Contact Us</h1>
        <div className="static-rule" />
        <p className="static-body">
          Have a suggestion, found a bug, or just want to talk films? We'd love
          to hear from you.
        </p>

        <form className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us what's on your mind…"
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <button type="button" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}

export default Contact;