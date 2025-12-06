"use client";

import type React from "react";

import { motion } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-6 md:py-8">
      <div className="max-w-7xl mx-auto backdrop-blur-2xl bg-white/70 border border-white/30 rounded-2xl md:rounded-full px-6 md:px-8 py-3 md:py-4 shadow-2xl">
        <div className="flex items-center justify-between gap-8 md:gap-12">
          <Link
            href="/"
            className="font-bold text-xl md:text-2xl text-foreground hover:text-[#DC2626] transition-colors flex items-center gap-2 flex-shrink-0"
            style={{ fontFamily: "var(--font-heading)" }}>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#DC2626] to-[#F59E0B] flex items-center justify-center text-white font-bold">
              G
            </div>
            <span className="hidden sm:inline">GSL</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-foreground hover:text-[#DC2626] transition-colors">
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-foreground hover:text-[#DC2626] transition-colors">
              About
            </Link>
            <Link
              href="/#process"
              className="text-sm font-medium text-foreground hover:text-[#DC2626] transition-colors">
              Process
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-medium text-foreground hover:text-[#DC2626] transition-colors">
              Contact
            </Link>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block btn-primary text-sm px-6 py-2"
            onClick={() =>
              document
                .getElementById("collab-modal")
                ?.classList.toggle("hidden")
            }>
            Let&apos;s Collaborate
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground flex-shrink-0">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation - Improved layout */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 flex flex-col gap-2 bg-white/90 backdrop-blur-xl border border-white/20 rounded-2xl p-4 w-[calc(100%-2rem)] shadow-xl">
            <Link
              href="/"
              className="text-sm font-medium text-foreground px-4 py-2 hover:bg-[#F8FAFC] rounded-lg transition-colors">
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-foreground px-4 py-2 hover:bg-[#F8FAFC] rounded-lg transition-colors">
              About
            </Link>
            <Link
              href="/#process"
              className="text-sm font-medium text-foreground px-4 py-2 hover:bg-[#F8FAFC] rounded-lg transition-colors">
              Process
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-medium text-foreground px-4 py-2 hover:bg-[#F8FAFC] rounded-lg transition-colors">
              Contact
            </Link>
            <button
              className="btn-primary text-sm w-full mt-2"
              onClick={() => {
                setIsOpen(false);
                document
                  .getElementById("collab-modal")
                  ?.classList.toggle("hidden");
              }}>
              Let&apos;s Collaborate
            </button>
          </motion.div>
        )}
      </div>

      {/* Contact Modal */}
      <ContactModal
        id="collab-modal"
        title="Let's Collaborate"
      />
    </motion.nav>
  );
}

function ContactModal({ id, title }: { id: string; title: string }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
    document.getElementById(id)?.classList.add("hidden");
  };

  return (
    <motion.div
      id={id}
      className="hidden fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          e.currentTarget.classList.add("hidden");
        }
      }}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <h2
          className="text-2xl font-bold text-foreground mb-6"
          style={{ fontFamily: "var(--font-heading)" }}>
          {title}
        </h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-4">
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
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
            required
          />
          <textarea
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626] min-h-24"
            required></textarea>
          <button
            type="submit"
            className="btn-primary w-full">
            Send Message
          </button>
        </form>
        <button
          onClick={() => document.getElementById(id)?.classList.add("hidden")}
          className="mt-4 w-full text-gray-600 hover:text-gray-800">
          Close
        </button>
      </motion.div>
    </motion.div>
  );
}
