// src/pages/Contact.jsx
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          console.log("Message sent:", result.text);
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error("Error:", error.text);
          alert("❌ Failed to send message, try again later.");
        }
      );
  };

  return (
    <section className="max-w-4xl mx-auto py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-6">Contact Me</h2>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="flex flex-col gap-4 max-w-md mx-auto"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          className="p-3 rounded border border-theme bg-[var(--card)]"
          required
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          className="p-3 rounded border border-theme bg-[var(--card)]"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          className="p-3 rounded border border-theme bg-[var(--card)]"
          required
        ></textarea>
        <button
          type="submit"
          className="px-6 py-3 rounded-lg border border-theme hover:bg-[var(--card)] transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
