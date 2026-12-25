import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiMail, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import FadeContent from "../animations/FadeContent";

const initialForm = { name: "", email: "", message: "" };

export const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");
  const [fly, setFly] = useState(false);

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
        `Postcard from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setFeedback("Opened your email client so you can send your postcard directly.");
      setFly(true);
      setTimeout(() => setFly(false), 900);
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
        if (!res.ok) throw new Error("Unable to send postcard right now.");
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
        if (!res.ok) throw new Error("Unable to send postcard right now.");
      }

      setStatus("success");
      setFeedback("Postcard sent. Thank you!");
      setForm(initialForm);
      setFly(true);
      setTimeout(() => setFly(false), 900);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err.message ||
          `Not sent. Check your connection or email ${email} directly.`
      );
    }
  };

  const socials = [
    { label: "GitHub", href: personalInfo.socials.github.url, icon: FaGithub },
    { label: "LinkedIn", href: personalInfo.socials.linkedin.url, icon: FaLinkedin },
    { label: "LeetCode", href: personalInfo.socials.leetcode.url, icon: SiLeetcode },
  ];

  return (
    <section
      id="contact"
      className="paper-grain relative z-10 bg-journal-bg py-20 pl-5 pr-9 sm:py-24 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Have something interesting in mind?"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Postcard Form */}
          <FadeContent className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`journal-postcard relative p-6 sm:p-8 ${
                fly ? "animate-postcard-fly" : ""
              }`}
            >
              {/* Reference Dotted Squirrel Stamp */}
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 border-[3px] border-dotted border-journal-mocha px-2.5 py-1.5 text-2xl rotate-[8deg] select-none"
              >
                🐿️
              </span>

              <p className="font-hand text-3xl font-semibold text-journal-mocha mb-6">
                To: {personalInfo.name}
              </p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-journal-espresso"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className="min-h-[44px] w-full border-b border-journal-mocha bg-transparent py-2 text-base text-journal-espresso focus:border-journal-espresso focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-journal-mocha">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-journal-espresso"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="min-h-[44px] w-full border-b border-journal-mocha bg-transparent py-2 text-base text-journal-espresso focus:border-journal-espresso focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-journal-mocha">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-journal-espresso"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full resize-none border-b border-journal-mocha bg-transparent py-2 text-base text-journal-espresso focus:border-journal-espresso focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-journal-mocha">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex min-h-[44px] items-center justify-center border border-journal-espresso bg-journal-espresso px-6 py-2.5 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha disabled:opacity-60"
                >
                  {status === "loading" ? "Sending…" : "Send postcard"}
                </button>

                {feedback && (
                  <p role="status" className="text-sm font-medium text-journal-mocha">
                    {feedback}
                  </p>
                )}
              </div>
            </form>
          </FadeContent>

          {/* Direct Details Card */}
          <FadeContent delay={0.08} className="lg:col-span-5">
            <div className="bg-journal-paper p-6 sm:p-8 shadow-[2px_6px_14px_rgba(56,39,31,0.14)] border-l-[6px] border-journal-caramel">
              <p className="font-hand text-2xl font-semibold text-journal-mocha">
                Direct channels
              </p>
              <p className="mt-2 text-base text-journal-espresso">
                {availability}
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${email}`}
                  className="flex min-h-[44px] items-center gap-3 text-base font-semibold text-journal-espresso hover:text-journal-mocha"
                >
                  <FiMail className="h-5 w-5 text-journal-mocha shrink-0" />
                  <span className="break-all">{email}</span>
                </a>

                <div className="flex items-center gap-3 text-base text-journal-mocha">
                  <FiMapPin className="h-5 w-5 shrink-0" />
                  <span>{location}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-journal-caramel/40 pt-5">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-journal-mocha/70 bg-journal-cream px-4 py-2 text-sm font-semibold text-journal-espresso transition-colors hover:bg-journal-sand"
                  >
                    <Icon className="h-4 w-4 text-journal-mocha" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </FadeContent>
        </div>
      </div>
    </section>
  );
};

export default Contact;
