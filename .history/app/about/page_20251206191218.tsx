"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Shield,
  Globe,
  Heart,
  ArrowRight,
  Zap,
  Users,
  Award,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Craftsmanship",
      description: "Passion and precision in every toy we create",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Eco-friendly practices at every step",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Bringing joy to children worldwide",
    },
    {
      icon: Shield,
      title: "Quality",
      description: "Rigorous testing ensures excellence",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Cutting-edge technology meets tradition",
    },
    {
      icon: Users,
      title: "Partnership",
      description: "Building long-term relationships",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to highest standards",
    },
    {
      icon: Leaf,
      title: "Responsibility",
      description: "Caring for our planet",
    },
  ];

  return (
    <main className="bg-white pt-32">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#020617] to-[#1a1a2e] text-white py-32 px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center">
          <h1
            className="text-5xl md:text-7xl font-bold mb-6"
            style={{ fontFamily: "var(--font-heading)" }}>
            About GSL Export Ltd
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Crafting joy and imagination with purpose and precision
          </p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#F59E0B]/5 rounded-3xl blur-2xl" />
            <div className="relative bg-gradient-to-br from-white to-[#F8FAFC] rounded-3xl border-2 border-[#DC2626]/20 p-8 md:p-12 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#F59E0B]/10 to-transparent rounded-full -mr-40 -mt-40" />

              <div className="relative z-10">
                <div className="flex justify-center mb-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F59E0B] flex items-center justify-center">
                    <Globe className="w-10 h-10 text-white" />
                  </div>
                </div>

                <h2
                  className="text-5xl md:text-6xl font-bold text-foreground mb-8 text-center"
                  style={{ fontFamily: "var(--font-heading)" }}>
                  Our Mission
                </h2>

                <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-balance text-center">
                  To deliver world-class export solutions by ensuring premium
                  quality products, reliable service, and long-term
                  partnerships. We believe in creating toys that inspire
                  creativity in children worldwide while maintaining the highest
                  standards of sustainability and ethical manufacturing.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Core Values Section */}
      <section className="py-32 px-4 md:px-8 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20">
            <h2
              className="text-5xl md:text-6xl font-bold text-foreground mb-6"
              style={{ fontFamily: "var(--font-heading)" }}>
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide every decision we make
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="group relative bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#DC2626]/50 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#DC2626]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <div className="mb-6 w-16 h-16 rounded-full bg-gradient-to-br from-[#DC2626]/20 to-[#F59E0B]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-[#DC2626]" />
                    </div>
                    <h3
                      className="text-xl font-bold text-foreground mb-3"
                      style={{ fontFamily: "var(--font-heading)" }}>
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2
              className="text-5xl md:text-6xl font-bold text-foreground mb-8"
              style={{ fontFamily: "var(--font-heading)" }}>
              Eco-Friendly Practices
            </h2>
          </div>

          <div className="space-y-8">
            {[
              "At GSL Export Ltd, sustainability is fundamental to our manufacturing philosophy. We use recyclable and biodegradable materials wherever possible, minimizing our environmental footprint while maintaining the highest quality standards.",
              "Our state-of-the-art facilities employ energy-efficient processes and waste reduction strategies. We're committed to supporting responsible sourcing and environmental stewardship throughout our supply chain.",
              "Every toy we produce is a testament to our commitment to the planet and to future generations of children worldwide. We continually innovate to find better ways to manufacture responsibly.",
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-lg text-gray-700 leading-relaxed bg-gradient-to-br from-[#F8FAFC] to-transparent p-6 rounded-xl border-l-4 border-[#F59E0B]">
                {text}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Location Section */}
      <section className="py-32 px-4 md:px-8 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12">
            <h2
              className="text-5xl md:text-6xl font-bold text-foreground mb-4"
              style={{ fontFamily: "var(--font-heading)" }}>
              Our Location
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border-2 border-gray-100 hover:border-[#DC2626]/30 transition-all">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F59E0B] flex items-center justify-center flex-shrink-0">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3
                  className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}>
                  Chattogram, Bangladesh
                </h3>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Located in Bangladesh&apos;s industrial hub, our modern
                  manufacturing facility combines traditional craftsmanship with
                  cutting-edge technology to produce world-class toys.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-gray-200">
              <div>
                <p className="font-semibold text-foreground mb-2">Address</p>
                <p className="text-gray-600">
                  Khowaj Nagar, Ajimpara
                  <br />
                  Karnafully, Chattogram
                  <br />
                  Bangladesh
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Region</p>
                <p className="text-gray-600">
                  Southeast Bangladesh - Industrial Zone
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center">
          <h2
            className="text-5xl md:text-6xl font-bold text-foreground mb-8"
            style={{ fontFamily: "var(--font-heading)" }}>
            Join Our Journey
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-12">
            Partner with us to bring quality, sustainable toys to children
            worldwide.
          </p>
          <motion.a
            href="/#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary px-10 py-4 text-lg inline-flex items-center gap-2 group">
            Get in Touch
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </motion.a>
        </motion.div>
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
                <h3
                  className="text-2xl font-bold"
                  style={{ fontFamily: "var(--font-heading)" }}>
                  GSL Export Ltd
                </h3>
              </div>
              <p className="text-gray-400">
                Bangladesh&apos;s premier sustainable toy manufacturer and
                exporter.
              </p>
            </div>

            <div>
              <h4
                className="font-bold text-lg mb-6"
                style={{ fontFamily: "var(--font-heading)" }}>
                Quick Links
              </h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a
                    href="/"
                    className="hover:text-[#F59E0B] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    className="hover:text-[#F59E0B] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/#process"
                    className="hover:text-[#F59E0B] transition-colors">
                    Process
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4
                className="font-bold text-lg mb-6"
                style={{ fontFamily: "var(--font-heading)" }}>
                Contact
              </h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a
                    href="mailto:info@gslexport.com"
                    className="hover:text-[#F59E0B] transition-colors">
                    info@gslexport.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+8801234567890"
                    className="hover:text-[#F59E0B] transition-colors">
                    +880 1234 567 890
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4
                className="font-bold text-lg mb-6"
                style={{ fontFamily: "var(--font-heading)" }}>
                Location
              </h4>
              <p className="text-gray-400 leading-relaxed text-sm">
                Khowaj Nagar, Ajimpara
                <br />
                Karnafully, Chattogram
                <br />
                Bangladesh
              </p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-center md:text-left text-sm">
                &copy; 2025 GSL Export Ltd. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#F59E0B] transition-colors text-sm">
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#F59E0B] transition-colors text-sm">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
