import { useContext, useState } from "react";
import { PortfolioMotion } from "./PortfolioMotion";
import SectionSketch from "./SectionSketch";
import {
  FaLinkedin,
  FaGithubSquare,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Contact = () => {
  const { enabled } = useContext(PortfolioMotion);
  const reveal = {
    initial: enabled ? { opacity: 0, y: 30 } : false,
    animate: enabled ? undefined : { opacity: 1, y: 0 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.15 },
    transition: { duration: 0.6 },
  };
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const contactItems = [
    {
      icon: FaEnvelope,
      title: "Email",
      content: "rishavjaiswal864@gmail.com",
      link: "mailto:rishavjaiswal864@gmail.com",
      linkText: "Send Email",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      content: "Bhubaneswar, Odisha, India",
      linkText: "Available for remote work",
      noLink: true,
    },
    {
      icon: FaGithubSquare,
      title: "GitHub",
      content: "@rishav161",
      link: "https://github.com/rishav161",
      linkText: "View Profile",
    },
  ];

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || !validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Preserve the existing EmailJS integration
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: "service_rwxj1ud",
            template_id: "template_un4xzep",
            user_id: "7rWXRAOmrWQW4wQD8",
            template_params: {
              from_name: formData.name,
              from_email: formData.email,
              subject: formData.subject,
              message: formData.message,
              to_email: "rishavjaiswal864@gmail.com",
            },
          }),
        },
      );

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        const errorData = await response.text();
        console.error("EmailJS Error:", errorData);
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <motion.div className="section-header" {...reveal}>
          <h2>Let’s build something meaningful.</h2>
          <SectionSketch kind="systems" />
          <p>
            I’m always open to discussing new opportunities, interesting
            projects, or just having a chat about technology
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Form */}
          <motion.div
            className="contact-form-container"
            data-aos="fade-up"
            data-aos-duration="1000"
            {...reveal}
          >
            <h3>Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  aria-label="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  maxLength={254}
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "error" : ""}
                />
                {errors.name && (
                  <span id="name-error" className="error-message">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  aria-label="Your email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  maxLength={254}
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "error" : ""}
                />
                {errors.email && (
                  <span id="email-error" className="error-message">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  aria-label="Subject"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  maxLength={254}
                  placeholder="Subject *"
                  value={formData.subject}
                  onChange={handleChange}
                  className={errors.subject ? "error" : ""}
                />
                {errors.subject && (
                  <span id="subject-error" className="error-message">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <textarea
                  id="contact-message"
                  name="message"
                  aria-label="Your message"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  maxLength={5000}
                  placeholder="Your Message *"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? "error" : ""}
                ></textarea>
                {errors.message && (
                  <span id="message-error" className="error-message">
                    {errors.message}
                  </span>
                )}
              </div>

              <motion.button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
                whileHover={
                  enabled ? { scale: isSubmitting ? 1 : 1.03 } : undefined
                }
                whileTap={
                  enabled ? { scale: isSubmitting ? 1 : 0.97 } : undefined
                }
              >
                {isSubmitting ? (
                  <>
                    <span className="loading-spinner-small"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Success/Error Messages */}
              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    className="submit-message success"
                    role="status"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <FaCheckCircle />
                    <span>
                      Message sent successfully! I’ll get back to you soon.
                    </span>
                  </motion.div>
                )}
                {submitStatus === "error" && (
                  <motion.div
                    className="submit-message error"
                    role="alert"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <FaExclamationCircle />
                    <span>
                      Failed to send message. Please try again or email me
                      directly.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
              <p className="form-note">
                Delivered through EmailJS. You can also email me directly.
              </p>
            </form>
          </motion.div>

          {/* Contact Info */}
          <div
            className="contact-info"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            {contactItems.map((item, index) => (
              <motion.div
                key={item.title}
                className="contact-item"
                {...reveal}
                whileHover={enabled ? { y: -4 } : undefined}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="contact-icon-wrapper">
                  <item.icon />
                </div>
                <div className="contact-details">
                  <h3>{item.title}</h3>
                  <p>{item.content}</p>
                  {item.noLink ? (
                    <span className="contact-link">{item.linkText}</span>
                  ) : (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {item.linkText}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div
            className="social-links-section"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <h3>Connect With Me</h3>
            <div className="contact-icon">
              <motion.a
                href="https://www.linkedin.com/in/rishav-jaiswal-55141824a/"
                target="_blank"
                rel="noopener noreferrer"
                className="items"
                aria-label="LinkedIn profile"
                whileHover={{ y: -8, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaLinkedin className="icons" />
              </motion.a>
              <motion.a
                href="https://github.com/rishav161"
                target="_blank"
                rel="noopener noreferrer"
                className="items"
                aria-label="GitHub profile"
                whileHover={{ y: -8, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithubSquare className="icons" />
              </motion.a>
              <motion.a
                href="mailto:rishavjaiswal864@gmail.com"
                className="items"
                aria-label="Email Rishav"
                whileHover={{ y: -8, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope className="icons" />
              </motion.a>
            </div>
          </div>
        </div>

        <div
          className="contact-cta"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="400"
        >
          <h3>Let’s Work Together</h3>
          <p>
            Have a project or opportunity in mind? Let’s talk about what you’re
            building and how I can contribute.
          </p>
          <div className="cta-buttons">
            <motion.a
              href="mailto:rishavjaiswal864@gmail.com"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaEnvelope />
              Start a Conversation
            </motion.a>
            <motion.a
              href="https://github.com/rishav161"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithubSquare />
              View My Work
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
