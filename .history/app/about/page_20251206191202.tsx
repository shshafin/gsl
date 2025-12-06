"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Factory, Target, Users, Globe2, Handshake, Star } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-900">
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-[60vh] md:h-[75vh] flex items-center justify-center">
        <Image
          src="/gsl-cover.jpeg"
          alt="GSL Banner"
          fill
          className="object-cover opacity-90"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl">
            About Gramin Star Leather Ltd.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed drop-shadow-xl">
            A world-class OEM/ODM leather goods manufacturer from Bangladesh,
            supplying premium export-quality products globally since 2013.
          </p>
        </motion.div>
      </section>

      {/* ===== MISSION + VISION ===== */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        <Card
          icon={
            <Target
              size={40}
              className="text-red-600"
            />
          }
          title="Our Mission"
          text="To deliver world-class leather products with sustainable manufacturing practices, top craftsmanship, and reliable global delivery."
        />
        <Card
          icon={
            <Factory
              size={40}
              className="text-red-600"
            />
          }
          title="Our Vision"
          text="To become Asia’s most trusted leather goods manufacturer by offering premium OEM/ODM production for global brands."
        />
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose GSL?
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
            Trusted by international brands who value quality, reliability,
            craftsmanship, and ethical production.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <Feature
            icon={
              <Star
                size={36}
                className="text-red-600"
              />
            }
            title="Premium Quality"
            text="We use export-grade materials processed through sustainable and ethical sourcing."
          />
          <Feature
            icon={
              <Globe2
                size={36}
                className="text-red-600"
              />
            }
            title="Global Expertise"
            text="Delivering to Europe, USA, Middle East, and major Asian markets for 10+ years."
          />
          <Feature
            icon={
              <Handshake
                size={36}
                className="text-red-600"
              />
            }
            title="OEM/ODM Specialists"
            text="From prototyping to mass production – we handle everything under one roof."
          />
        </div>
      </section>

      {/* ===== COMPANY STORY ===== */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}>
            <Image
              src="/gsl-factory.jpg"
              width={600}
              height={500}
              className="rounded-xl shadow-lg object-cover"
              alt="GSL Factory"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Our Story</h2>
            <p className="text-gray-700 leading-relaxed">
              Established in 2013, Gramin Star Leather Ltd. set out with one
              mission — to represent Bangladesh globally through top-tier
              leather goods manufacturing.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With a skilled workforce and state-of-the-art machinery, we
              produce export-standard leather goods trusted by global brands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== LEADERSHIP SECTION ===== */}
      <section className="bg-gray-100 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Our Leadership</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center">
          <Image
            src="/owner.jpg"
            width={320}
            height={320}
            className="rounded-xl shadow-lg object-cover"
            alt="Chairman"
          />

          <h3 className="text-xl font-bold mt-6">Md. Khairul Alam</h3>
          <p className="text-gray-600">Chairman, GSL Group</p>
        </motion.div>
      </section>

      {/* FOOTER stays as it is in your layout */}
    </div>
  );
}

/* ===== REUSABLE COMPONENTS ===== */

function Card({ icon, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
      <div>{icon}</div>
      <h3 className="text-2xl font-semibold mt-4">{title}</h3>
      <p className="text-gray-600 mt-2 leading-relaxed">{text}</p>
    </motion.div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
      <div className="mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-600 leading-relaxed">{text}</p>
    </motion.div>
  );
}
