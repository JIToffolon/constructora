"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/animated-counter";
import { Award, Briefcase, Truck } from "lucide-react";

export function Stats() {
  const stats = [
    {
      value: 150,
      suffix: "+",
      label: "PROYECTOS ENTREGADOS",
      sub: "Obras residenciales, industriales y viales certificadas bajo normas estrictas de calidad.",
      icon: Briefcase,
    },
    {
      value: 25,
      suffix: "",
      label: "AÑOS DE EXPERIENCIA",
      sub: "Trayectoria sólida en el sector de la edificación pesada e ingeniería de alta complejidad.",
      icon: Award,
    },
    {
      value: 42,
      suffix: "u.",
      label: "MAQUINARIA PROPIA",
      sub: "Flota pesada moderna (excavadoras, grúas y camiones) que optimiza tiempos y reduce costos.",
      icon: Truck,
    },
  ];

  return (
    <section id="metricas" className="relative w-full py-16 bg-zinc-950 border-y-2 border-zinc-800 overflow-hidden">
      {/* Noise and Yellow Grid */}
      <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-grid-yellow opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-zinc-900 border-2 border-zinc-900 bg-zinc-950/80">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-8 md:p-10 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-primary text-black p-2 border border-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[9px] text-zinc-650">[ REG: K-STATS_{idx + 1} ]</span>
                </div>
                
                <div className="my-6">
                  <div className="text-6xl md:text-7xl xl:text-8xl font-black text-white tracking-tighter font-mono flex items-baseline gap-1 select-none">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-primary tracking-widest mt-2 block">
                    {stat.label}
                  </span>
                </div>

                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed border-t border-zinc-900 pt-4 mt-2">
                  {stat.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
