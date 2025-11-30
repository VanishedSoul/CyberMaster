"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    companyType: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle, submitting, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const FORMSPREE_ENDPOINT = "https://formspree.io/f/mblenojp";

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          companyName: "",
          companyType: "",
          phone: "",
          message: "",
        });
        
        // Reset status after 5 seconds so the message disappears
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        console.error("Form submission failed");
      }
    } catch (error) {
      setStatus("error");
      console.error("Error submitting form:", error);
    }
  };

  const inputClasses = 
    "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all duration-300 font-sans";

  return (
    <section id="contact" className="relative flex flex-col justify-center min-h-[100dvh] py-24 bg-black pb-safe">
      {/* Background decorative gradient */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 px-6 mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-sm font-sans tracking-[0.2em] text-gray-400 uppercase mb-4">
            Get in Touch
          </h2>
          <h3 className="font-serif text-4xl text-white md:text-5xl">
            Let's start a project together
          </h3>
        </motion.div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="ml-1 font-sans text-sm text-gray-400">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="ml-1 font-sans text-sm text-gray-400">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Row 2: Company Name & Type */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="companyName" className="ml-1 font-sans text-sm text-gray-400">
                  Company Name *
                </label>
                <input
                  type="text"
                  name="companyName"
                  id="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Cyber Corp"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="companyType" className="ml-1 font-sans text-sm text-gray-400">
                  Type of Company *
                </label>
                <input
                  type="text"
                  name="companyType"
                  id="companyType"
                  required
                  value={formData.companyType}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="ISP / Enterprise / Startup"
                />
              </div>
            </div>

            {/* Row 3: Phone (Optional) */}
            <div className="space-y-2">
              <label htmlFor="phone" className="ml-1 font-sans text-sm text-gray-400">
                Phone Number <span className="text-gray-600">(Optional)</span>
              </label>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                className={inputClasses}
                placeholder="+92 300 1234567"
              />
            </div>

            {/* Row 4: Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="ml-1 font-sans text-sm text-gray-400">
                Tell us about your project *
              </label>
              <textarea
                name="message"
                id="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className={`${inputClasses} resize-none`}
                placeholder="We need help with network optimization..."
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className={`px-10 py-4 text-sm font-bold tracking-widest text-black transition-transform bg-white rounded-full hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed ${status === "error" ? "bg-red-500 text-white" : ""}`}
              >
                {status === "submitting"
                  ? "SENDING..."
                  : status === "success"
                  ? "MESSAGE SENT!"
                  : status === "error"
                  ? "FAILED - TRY AGAIN"
                  : "SEND MESSAGE"}
              </button>
            </div>

            {/* --- NEW: Success/Error Notification Box --- */}
            <AnimatePresence>
                {status === "success" && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 mt-6 text-center border rounded-lg bg-green-900/20 border-green-500/30"
                    >
                        <p className="font-medium text-green-400">
                            Thank you! Your message has been sent successfully. We will be in touch shortly.
                        </p>
                    </motion.div>
                )}

                {status === "error" && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 mt-6 text-center border rounded-lg bg-red-900/20 border-red-500/30"
                    >
                        <p className="font-medium text-red-400">
                            Something went wrong. Please check your connection or try again later.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

          </form>
        </motion.div>
      </div>
    </section>
  );
}