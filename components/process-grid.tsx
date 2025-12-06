"use client"

import { motion } from "framer-motion"
import {
  Package,
  Scissors,
  Lightbulb,
  Sparkles,
  Wind,
  Leaf,
  Gauge,
  Zap,
  CheckCircle,
  BedDouble as Needle,
} from "lucide-react"

const processes = [
  { id: 1, title: "Packing & Finishing", description: "Professional finishing and packaging", icon: Package, span: 1 },
  { id: 2, title: "Cutting", description: "Precision cutting for perfect shapes", icon: Scissors, span: 1 },
  { id: 3, title: "Hand Sewing", description: "Expert craftsmanship in every stitch", icon: Needle, span: 1 },
  {
    id: 4,
    title: "Sample & Product Development",
    description: "Creating prototypes and testing designs",
    icon: Lightbulb,
    span: 2,
  },
  { id: 5, title: "Embroidery", description: "Detailed embroidery for unique designs", icon: Sparkles, span: 1 },
  { id: 6, title: "Stuffing", description: "Filling toys with care and precision", icon: Wind, span: 1 },
  { id: 7, title: "Raw Materials Store", description: "Sourcing premium, eco-friendly materials", icon: Leaf, span: 1 },
  { id: 8, title: "Sewing", description: "Final stitching for durability", icon: Gauge, span: 1 },
  {
    id: 9,
    title: "Accessories Section (Plastic & Poly)",
    description: "Adding quality components",
    icon: Zap,
    span: 1,
  },
  {
    id: 10,
    title: "Quality Section",
    description: "Rigorous testing and inspection",
    icon: CheckCircle,
    span: 2,
  },
]

export default function ProcessGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 auto-rows-max"
    >
      {processes.map((process) => {
        const Icon = process.icon
        const colSpan = process.span === 2 ? "md:col-span-2 lg:col-span-2" : ""

        return (
          <motion.div key={process.id} variants={cardVariants} className={`${colSpan}`} whileHover={{ y: -8 }}>
            <div className="group relative h-full bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300 border-2 border-gray-100 hover:border-[#DC2626] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#DC2626]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10 h-full flex flex-col">
                <div className="mb-4 w-12 h-12 rounded-lg bg-[#DC2626]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-[#DC2626]" />
                </div>

                <h3
                  className="text-lg md:text-xl font-bold text-foreground mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {process.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 flex-grow">{process.description}</p>

                <div className="mt-4 w-0 h-1 group-hover:w-12 transition-all duration-300 bg-[#DC2626]" />
              </div>
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
