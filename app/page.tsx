"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import ProcessGrid from "@/components/process-grid"
import { ArrowRight, Globe, MapPin, Mail, Phone } from "lucide-react"

export default function Home() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  return (
    <main className="bg-white overflow-hidden" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div style={{ y: backgroundY }} className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/toy-factory-floor-manufacturing.jpg')",
              }}
            />
            <div className="absolute inset-0 bg-black/50" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-balance"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Captivating Imaginations Worldwide
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 mb-12 text-balance font-medium"
          >
            Premium Quality Toy Manufacturing & Export Solutions from Bangladesh
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary px-8 py-4 text-lg inline-flex items-center gap-2 group"
          >
            Explore Our Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </section>

      {/* Mission Section - More luxurious redesign */}
      <section className="py-32 px-4 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#F59E0B]/5 rounded-3xl blur-2xl" />
              <div className="relative bg-white rounded-3xl p-12 md:p-16 border-2 border-[#DC2626]/20 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#F59E0B]/10 to-transparent rounded-full -mr-40 -mt-40" />

                <div className="relative z-10">
                  <div className="flex justify-center mb-8">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F59E0B] flex items-center justify-center">
                      <Globe className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  <h2
                    className="text-5xl md:text-6xl font-bold text-foreground mb-8 text-center"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Our Mission
                  </h2>

                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-balance text-center mb-8">
                    To deliver world-class export solutions by ensuring premium quality products, reliable service, and
                    long-term partnerships that add value to our global clients. We craft joy, inspire imagination, and
                    build trust through innovation and excellence.
                  </p>

                  <div className="flex flex-wrap justify-center gap-8 pt-8 border-t border-gray-200">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-[#DC2626]" style={{ fontFamily: "var(--font-heading)" }}>
                        20+
                      </p>
                      <p className="text-gray-600 text-sm">Years Experience</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-[#DC2626]" style={{ fontFamily: "var(--font-heading)" }}>
                        50+
                      </p>
                      <p className="text-gray-600 text-sm">Global Clients</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-[#DC2626]" style={{ fontFamily: "var(--font-heading)" }}>
                        100%
                      </p>
                      <p className="text-gray-600 text-sm">Quality Assured</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 px-4 md:px-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2
              className="text-5xl md:text-6xl font-bold text-foreground mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Our Production Departments
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Explore the precision, sustainability, and craftsmanship behind every toy
            </p>
          </motion.div>
          <ProcessGrid />
        </div>
      </section>

      {/* Contact Section - Enhanced with location cards and forms */}
      <section id="contact" className="py-32 px-4 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2
              className="text-5xl md:text-6xl font-bold text-foreground mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Connect With Us
            </h2>
            <p className="text-lg text-gray-600">Let&apos;s build something amazing together</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-white to-[#F8FAFC] rounded-2xl p-8 border-2 border-[#DC2626]/20 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F59E0B] flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Our Location
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Khowaj Nagar, Ajimpara
                <br />
                Karnafully, Chattogram
                <br />
                Bangladesh
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#DC2626] font-semibold hover:gap-3 transition-all"
              >
                View on Map <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-white to-[#F8FAFC] rounded-2xl p-8 border-2 border-[#F59E0B]/20 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#DC2626] flex items-center justify-center mb-6">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Email Us
              </h3>
              <p className="text-gray-600 mb-6">
                <a href="mailto:info@gslexport.com" className="hover:text-[#DC2626] transition-colors">
                  info@gslexport.com
                </a>
              </p>
              <button
                onClick={() => document.getElementById("email-modal")?.classList.toggle("hidden")}
                className="inline-flex items-center gap-2 text-[#DC2626] font-semibold hover:gap-3 transition-all"
              >
                Send Email <ArrowRight size={16} />
              </button>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-white to-[#F8FAFC] rounded-2xl p-8 border-2 border-[#DC2626]/20 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F59E0B] flex items-center justify-center mb-6">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Call Us
              </h3>
              <p className="text-gray-600 mb-6">
                <a href="tel:+8801234567890" className="hover:text-[#DC2626] transition-colors">
                  +880 1234 567 890
                </a>
              </p>
              <a
                href="tel:+8801234567890"
                className="inline-flex items-center gap-2 text-[#DC2626] font-semibold hover:gap-3 transition-all"
              >
                Call Now <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>

          {/* Conversation CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#DC2626]/5 to-[#F59E0B]/5 rounded-3xl p-12 md:p-16 border-2 border-[#DC2626]/20 text-center"
          >
            <h3
              className="text-4xl md:text-5xl font-bold text-foreground mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Start a Conversation
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Tell us about your toy manufacturing needs and let&apos;s explore partnership opportunities.
            </p>
            <button
              onClick={() => document.getElementById("conversation-modal")?.classList.toggle("hidden")}
              className="btn-primary px-8 py-4 text-lg inline-flex items-center gap-2 group"
            >
              Start Conversation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Contact Modals */}
        <ContactFormModal id="email-modal" title="Send us an Email" />
        <ContactFormModal id="conversation-modal" title="Start a Conversation" />
      </section>

      {/* Footer */}
      <footer className="bg-[#020617] text-white py-20 px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#DC2626] to-[#F59E0B] flex items-center justify-center text-white font-bold">
                  G
                </div>
                <h3 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                  GSL Export Ltd
                </h3>
              </div>
              <p className="text-gray-400">Bangladesh&apos;s premier sustainable toy manufacturer and exporter.</p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Quick Links
              </h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="/" className="hover:text-[#F59E0B] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-[#F59E0B] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="/#process" className="hover:text-[#F59E0B] transition-colors">
                    Process
                  </a>
                </li>
                <li>
                  <a href="/#contact" className="hover:text-[#F59E0B] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Location
              </h4>
              <p className="text-gray-400 leading-relaxed">
                Khowaj Nagar, Ajimpara
                <br />
                Karnafully, Chattogram
                <br />
                Bangladesh
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Get in Touch
              </h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="mailto:info@gslexport.com" className="hover:text-[#F59E0B] transition-colors">
                    info@gslexport.com
                  </a>
                </li>
                <li>
                  <a href="tel:+8801234567890" className="hover:text-[#F59E0B] transition-colors">
                    +880 1234 567 890
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-center md:text-left">&copy; 2025 GSL Export Ltd. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-[#F59E0B] transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-[#F59E0B] transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

function ContactFormModal({ id, title }: { id: string; title: string }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
    document.getElementById(id)?.classList.add("hidden")
  }

  return (
    <motion.div
      id={id}
      className="hidden fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          e.currentTarget.classList.add("hidden")
        }
      }}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "var(--font-heading)" }}>
          {title}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
            required
          />
          <textarea
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626] min-h-24"
            required
          ></textarea>
          <button type="submit" className="btn-primary w-full">
            Send Message
          </button>
        </form>
        <button
          onClick={() => document.getElementById(id)?.classList.add("hidden")}
          className="mt-4 w-full text-gray-600 hover:text-gray-800"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  )
}
