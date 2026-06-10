"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HardHat, Compass, Layers, Milestone, ArrowUpRight } from "lucide-react";

export function Services() {
  const services = [
    {
      id: "01",
      title: "Construcción Civil",
      desc: "Ejecución de obras de infraestructura a gran escala, edificación industrial, naves logísticas y estructuras de hormigón armado de alta resistencia estructural.",
      icon: HardHat,
      img: "/images/civil_construction.png",
      span: "lg:col-span-7",
      specs: ["Hormigón H-40/H-50", "Estructuras de Acero", "Estudios de Suelo"],
    },
    {
      id: "02",
      title: "Arquitectura Técnica",
      desc: "Diseño conceptual y ejecutivo combinando estética de vanguardia y viabilidad estructural técnica de alto nivel.",
      icon: Compass,
      img: "/images/architectural_blueprint.png",
      span: "lg:col-span-5",
      specs: ["BIM Modeling", "Renders 3D", "Planos Ejecutivos"],
    },
    {
      id: "03",
      title: "Remodelaciones & Lofts",
      desc: "Transformación radical de espacios comerciales, corporativos e industriales abandonados en oficinas premium y locales comerciales de diseño editorial.",
      icon: Layers,
      img: "/images/remodeling_after.png",
      span: "lg:col-span-5",
      specs: ["Diseño Interior", "Refuerzo Estructural", "Instalaciones"],
    },
    {
      id: "04",
      title: "Dirección de Obra",
      desc: "Supervisión y control técnico-económico riguroso. Garantizamos plazos de entrega, optimización de costos y cumplimiento estricto de normativas viales.",
      icon: Milestone,
      img: "/images/completed_building_1.png",
      span: "lg:col-span-7",
      specs: ["Project Management", "Control de Calidad", "Auditoría de Costos"],
    },
  ];

  return (
    <section id="servicios" className="relative w-full py-20 bg-background border-t-2 border-zinc-800">
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 bottom-0 left-[8%] w-[1px] bg-zinc-800/40 hidden md:block" />
      <div className="absolute top-0 bottom-0 right-[8%] w-[1px] bg-zinc-800/40 hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b-2 border-zinc-800 pb-12 mb-16 gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase block mb-3">
              [ CAPACIDADES / DIVISIÓN TÉCNICA ]
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none">
              NUESTROS SERVICIOS
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-mono text-[10px] text-zinc-550 uppercase leading-relaxed">
              OPERAMOS BAJO ESTRICTOS PROTOCOLOS DE SEGURIDAD INDUSTRIAL (ISO 9001, OHSAS 18001). CADA UNIDAD CUENTA CON EQUIPAMIENTO PROPIO Y DIRECCIÓN A CARGO DE INGENIEROS COLEGIADOS.
            </p>
          </div>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {services.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
                className={`${svc.span} group`}
              >
                <div className="relative border-2 border-zinc-850 bg-zinc-900/10 backdrop-blur-sm p-6 md:p-8 h-full flex flex-col justify-between hover:border-primary transition-all duration-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.5)] hover:shadow-[5px_5px_0px_0px_rgba(245,158,11,1)] hover:-translate-x-[2px] hover:-translate-y-[2px]">
                  
                  {/* Card Corner Accents */}
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-zinc-800 group-hover:bg-primary transition-colors" />
                  <div className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-zinc-800 group-hover:bg-primary transition-colors" />

                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="bg-zinc-900 text-zinc-400 group-hover:bg-primary group-hover:text-black p-3 border border-zinc-800 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-3xl font-black text-zinc-800 group-hover:text-primary/30 transition-colors">
                        {svc.id}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-primary transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-zinc-450 text-sm leading-relaxed mb-6">
                      {svc.desc}
                    </p>
                  </div>

                  <div>
                    {/* Image frame */}
                    <div className="relative h-44 w-full mb-6 overflow-hidden border border-zinc-800 group-hover:border-zinc-700">
                      <Image
                        src={svc.img}
                        alt={svc.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
                      
                      {/* Specs tags */}
                      <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 z-10">
                        {svc.specs.map((spec) => (
                          <span
                            key={spec}
                            className="bg-black/90 text-zinc-350 font-mono text-[9px] font-bold px-2 py-0.5 border border-zinc-850"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action trigger */}
                    <div className="flex justify-end items-center text-zinc-500 group-hover:text-primary transition-colors font-mono text-[10px] font-bold tracking-widest gap-1.5 cursor-pointer">
                      <span>VER FICHA TÉCNICA</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
