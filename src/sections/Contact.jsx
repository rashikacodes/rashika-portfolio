import React, { useState } from "react";
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import FadeContent from "../animations/FadeContent";

const initialForm = { name: "", email: "", message: "" };

export const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const { email, location, availability, emailjs, formspreeEndpoint } =
    personalInfo.contact;

  const hasEmailJS = Boolean(
    emailjs.serviceId && emailjs.templateId && emailjs.publicKey
  );
  const hasFormspree = Boolean(formspreeEndpoint);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!hasEmailJS && !hasFormspree) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setFeedback(
        "Opened your default email app so you can send your message directly."
      );
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      if (hasFormspree) {
        const res = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error("Unable to send message right now.");
      } else {
        const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailjs.serviceId,
            template_id: emailjs.templateId,
            user_id: emailjs.publicKey,
            template_params: {
              from_name: form.name.trim(),
              from_email: form.email.trim(),
              message: form.message.trim(),
            },
          }),
        });
        if (!res.ok) throw new Error("Unable to send message right now.");
      }

      setStatus("success");
      setFeedback("Thank you for reaching out! Your message has been sent.");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err.message ||
          `Something went wrong. You can also email me directly at ${email}.`
      );
    }
  };

  const socials = [
    { label: "GitHub", href: personalInfo.socials.github.url, icon: FaGithub },
    { label: "LinkedIn", href: personalInfo.socials.linkedin.url, icon: FaLinkedin },
    { label: "LeetCode", href: personalInfo.socials.leetcode.url, icon: SiLeetcode },
  ];

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          description="Open to software engineering internships, full-stack roles, and AI/ML collaborations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Card */}
          <FadeContent className="lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-ide-border bg-ide-bg px-3.5 py-1.5 text-xs font-medium text-ide-green">
                  <span className="h-2 w-2 rounded-full bg-ide-green animate-pulse" />
                  <span>{availability}</span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-ide-text">
                  Let&apos;s Connect
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ide-muted">
                  Send a message using the form or reach out directly through email or social profiles.
                </p>

                <div className="mt-6 space-y-3.5">
                  <a
                    href={`mailto:${email}`}
                    className="flex min-h-[44px] items-center gap-3.5 rounded-xl border border-ide-border bg-ide-bg/75 p-4 transition-colors hover:border-ide-cyan/50"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ide-violet/15 text-ide-violet">
                      <FiMail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ide-subtle">
                        Email
                      </p>
                      <p className="truncate text-sm font-semibold text-ide-cyan">
                        {email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl border border-ide-border bg-ide-bg/75 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ide-cyan/15 text-ide-cyan">
                      <FiMapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ide-subtle">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-ide-text">
                        {location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-ide-border pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ide-subtle">
                  Social Links
                </p>
                <div className="flex flex-wrap gap-3">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-4 py-2 text-sm font-medium text-ide-text transition-colors hover:border-ide-violet/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                    >
                      <Icon className="h-4 w-4 text-ide-violet" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </FadeContent>

          {/* Right Card: Contact Form */}
          <FadeContent delay={0.08} className="lg:col-span-7">
            <SpotlightCard>
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-ide-text"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="min-h-[44px] w-full rounded-xl border border-ide-border bg-ide-bg px-4 py-3 text-base text-ide-text placeholder-ide-subtle transition-colors focus:border-ide-cyan focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-sm text-ide-amber">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-ide-text"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="min-h-[44px] w-full rounded-xl border border-ide-border bg-ide-bg px-4 py-3 text-base text-ide-text placeholder-ide-subtle transition-colors focus:border-ide-cyan focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-sm text-ide-amber">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-ide-text"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full resize-none rounded-xl border border-ide-border bg-ide-bg px-4 py-3 text-base text-ide-text placeholder-ide-subtle transition-colors focus:border-ide-cyan focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-sm text-ide-amber">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-xl border border-ide-green/40 bg-ide-green/10 p-3.5 text-sm text-ide-green"
                  >
                    <FiCheckCircle className="h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 rounded-xl border border-ide-amber/40 bg-ide-amber/10 p-3.5 text-sm text-ide-amber"
                  >
                    <FiAlertCircle className="h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-ide-violet px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ide-violet/90 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                >
                  {status === "loading" ? (
                    <>
                      <FiLoader className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <FiSend className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </SpotlightCard>
          </FadeContent>
        </div>
      </div>
    </section>
  );
};

export default Contact;
