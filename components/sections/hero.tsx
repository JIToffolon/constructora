"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const titleWords = ["CONSTRUIMOS", "EL FUTURO,", "HOY."];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const imageBlockVariants = {
    hidden: { x: 80, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.5 },
    },
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-background bg-grid-pattern py-10 sm:py-16 md:py-24">
      {/* Noise Texture layer */}
      <div className="absolute inset-0 bg-noise pointer-events-none z-10" />

      {/* Decorative vertical lines */}
      <div className="absolute top-0 bottom-0 left-[8%] w-[1px] bg-zinc-800/40 hidden md:block" />
      <div className="absolute top-0 bottom-0 left-[45%] w-[1px] bg-zinc-800/40 hidden xl:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Copy and Controls */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center select-none"
          >
            {/* Tagline */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 border border-zinc-800 bg-zinc-900/60 px-3 py-1 w-fit mb-4 sm:mb-6"
            >
              <HardHat className="w-4 h-4 text-primary" />
              <span className="font-mono text-[10px] md:text-xs font-bold tracking-widest text-zinc-400">
                SÓLIDA INGENIERÍA / PROYECTOS A GRAN ESCALA
              </span>
            </motion.div>

            {/* Giant Title */}
            <motion.h1
              variants={itemVariants}
              className="text-[11vw] sm:text-6xl md:text-7xl xl:text-8xl font-black text-white tracking-tighter leading-none mb-4 sm:mb-6 font-sans flex flex-col"
            >
              {titleWords.map((word, i) => (
                <span key={i} className={i === 2 ? "text-primary text-stroke-none" : ""}>
                  {word}
                </span>
              ))}
            </motion.h1>

            {/* Subheading / Tech Details */}
            <motion.p
              variants={itemVariants}
              className="text-zinc-400 text-sm md:text-base max-w-prose mb-6 sm:mb-10 leading-relaxed font-sans"
            >
              Diseñamos, dirigimos y ejecutamos obras de ingeniería civil, arquitectura vanguardista y remodelaciones corporativas de alta precisión. Construimos estructuras sólidas y duraderas bajo normas internacionales de máxima seguridad.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                asChild
                className="rounded-none bg-primary text-primary-foreground font-mono text-xs font-bold px-8 py-7 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <Link href="#cotizacion">
                  PEDIR PRESUPUESTO
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              
              <Button
                asChild
                variant="outline"
                className="rounded-none border-2 border-zinc-700 bg-transparent text-white font-mono text-xs font-bold px-8 py-7 hover:bg-zinc-900 hover:border-zinc-500 transition-colors"
              >
                <Link href="#portafolio">NUESTROS PROYECTOS</Link>
              </Button>
            </motion.div>

            {/* Micro Details (Blueprint style) */}
            <motion.div
              variants={itemVariants}
              className="mt-6 sm:mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-zinc-800/80 pt-4 sm:pt-6 font-mono text-[10px] text-zinc-550"
            >
              <div className="flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-primary" />
                <span>N 19°26&apos;24.2&quot; / W 99°08&apos;01.1&quot;</span>
              </div>
              <div>
                <span>REGISTRO S.O.C: 00982-K</span>
              </div>
              <div className="hidden sm:block">
                <span>SEGURIDAD: CLASE A1</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Visual Image Layout */}
          <motion.div
            variants={imageBlockVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 relative"
          >
            {/* The main picture border */}
            <div className="relative border-4 border-zinc-800 p-2 bg-zinc-900/40 backdrop-blur-sm shadow-[8px_8px_0px_0px_rgba(245,158,11,0.15)] group">
              {/* Corner brackets */}
              <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-primary" />
              <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-primary" />
              <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-primary" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-primary" />

              {/* Main Image */}
              <div className="relative h-[300px] sm:h-[400px] w-full overflow-hidden bg-zinc-950">
                <Image
                  src="/images/drone_construction.png"
                  alt="Drone photo of skyscraper construction"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Overlay Tech Tag */}
              <div className="absolute left-4 sm:-left-4 bottom-4 sm:bottom-8 bg-zinc-950/95 border-2 border-primary p-4 font-mono text-[10px] text-zinc-400 max-w-[calc(100%-32px)] sm:max-w-[260px] shadow-[4px_4px_0px_0px_rgba(245,158,11,1)]">
                <div className="flex justify-between border-b border-zinc-800 pb-1.5 mb-1.5 font-bold text-white">
                  <span>REF. PROYECTO</span>
                  <span className="text-primary">KR-902-SKYSCRAPER</span>
                </div>
                <div className="space-y-0.5 text-zinc-400">
                  <p>ESTRUCTURA: Hormigón H-40 / Acero ASTM-A36</p>
                  <p>ESTADO DE AVANCE: 82.5% [FASE DE FACHADA]</p>
                  <p>MAQUINARIA: 14 Equipos Pesados Activos</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
