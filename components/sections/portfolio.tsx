"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Building, MapPin, Maximize2, ShieldCheck } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  area: string;
  year: string;
  mainImage: string;
  images: string[];
  desc: string;
  certifications: string[];
  specs: { [key: string]: string };
}

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "01",
      title: "Torre Corporativa Nexus-10",
      category: "Edificación Civil / Oficinas",
      location: "Distrito Financiero, CDMX",
      area: "14,500 m²",
      year: "2025",
      mainImage: "/images/completed_building_1.png",
      images: [
        "/images/completed_building_1.png",
        "/images/drone_construction.png",
        "/images/architectural_blueprint.png",
      ],
      desc: "Torre de 32 niveles con estructura de hormigón reforzado de alta resistencia (H-50) y fachada flotante de vidrio acústico termo-eficiente. Diseñado bajo estándares LEED Gold.",
      certifications: ["LEED GOLD", "ISO 9001:2015", "ESTRUCTURA CLASE A"],
      specs: {
        "Cimentación": "Pilotes a 45 metros de profundidad",
        "Estructura": "Acero Estructural A572 y Hormigón H-50",
        "Eficiencia": "Ahorro de 32% en consumo energético",
      },
    },
    {
      id: "02",
      title: "Planta Industrial Petro-V",
      category: "Infraestructura Pesada",
      location: "Complejo Portuario, Tabasco",
      area: "8,200 m²",
      year: "2024",
      mainImage: "/images/civil_construction.png",
      images: [
        "/images/civil_construction.png",
        "/images/drone_construction.png",
        "/images/architectural_blueprint.png",
      ],
      desc: "Ejecución de cimentaciones especiales y montaje de superestructuras de acero para la contención y distribución de crudo. Obra civil ejecutada sin incidentes de seguridad en 350,000 horas/hombre.",
      certifications: ["ISO 14001:2015", "CÁMARA DE LA CONSTRUCCIÓN", "ACERO CERT. ASTM"],
      specs: {
        "Resistencia": "Soporte de carga de 250 toneladas por m²",
        "Seguridad": "0 accidentes durante toda la obra civil",
        "Hormigón": "Tratamiento anticorrosión marina especial",
      },
    },
    {
      id: "03",
      title: "Centro de Carga Logística Alpha",
      category: "Naves Logísticas / Acero",
      location: "Corredor Industrial, Querétaro",
      area: "35,000 m²",
      year: "2023",
      mainImage: "/images/drone_construction.png",
      images: [
        "/images/drone_construction.png",
        "/images/civil_construction.png",
        "/images/completed_building_1.png",
      ],
      desc: "Nave industrial de claros libres de 45 metros utilizando estructuras de alma llena de acero de alta resistencia. Piso industrial pulido con endurecedor de cuarzo y resistencia de 8 ton/m².",
      certifications: ["CONSTRUCCIÓN SOSTENIBLE", "CERTIFICACIÓN DE PISOS TR34"],
      specs: {
        "Claridad libre": "45 metros sin columnas intermedias",
        "Piso": "Superplano con endurecedor de cuarzo",
        "Techo": "Aislante térmico termoacústico KR-18",
      },
    },
  ];

  return (
    <section id="portafolio" className="relative w-full py-20 bg-background border-t-2 border-zinc-800">
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 bottom-0 left-[8%] w-[1px] bg-zinc-800/40 hidden md:block" />
      <div className="absolute top-0 bottom-0 right-[8%] w-[1px] bg-zinc-800/40 hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b-2 border-zinc-800 pb-12 mb-16 gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase block mb-3">
              [ PORTAFOLIO DE OBRAS / HITOS ]
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none">
              PROYECTOS EJECUTADOS
            </h2>
          </div>
          <div className="max-w-md font-mono text-[10px] text-zinc-550 uppercase leading-relaxed">
            NUESTRA CARTERA DE OBRAS AVALA LA PRECISIÓN Y SOLIDEZ TÉCNICA QUE IMPRIMIMOS A CADA PROYECTO. DESDE TORRES DE OFICINAS HASTA LOGÍSTICA COMPLEJA.
          </div>
        </div>

        {/* 1. FEATURED CASE STUDY: Before/After Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between border-2 border-zinc-850 p-6 md:p-8 bg-zinc-950/70 backdrop-blur-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,0.5)]">
            <div>
              <div className="flex items-center gap-2 border border-primary text-primary px-3 py-1 font-mono text-[10px] font-bold w-fit mb-6">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>CASO DE ÉXITO: REMODELACIÓN LOFT CORPORATIVO</span>
              </div>
              <h3 className="text-3xl font-black text-white tracking-tight mb-4 uppercase">
                Estudio de Diseño N-02
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Transformación integral de un antiguo almacén de ladrillos del siglo XX en una oficina corporativa de estilo editorial premium. Refuerzo estructural completo de las vigas originales con perfiles de acero IPE-300 y pulido de hormigón original.
              </p>
            </div>
            
            <div className="border-t border-zinc-800 pt-6">
              <div className="grid grid-cols-2 gap-4 font-mono text-[11px]">
                <div>
                  <span className="text-zinc-550 block">UBICACIÓN</span>
                  <span className="text-zinc-300 font-bold">Zona Industrial, Guadalajara</span>
                </div>
                <div>
                  <span className="text-zinc-550 block">SUPERFICIE</span>
                  <span className="text-zinc-300 font-bold">1,200 m² cubiertos</span>
                </div>
                <div className="mt-2">
                  <span className="text-zinc-550 block">DURACIÓN</span>
                  <span className="text-zinc-300 font-bold">90 Días de obra</span>
                </div>
                <div className="mt-2">
                  <span className="text-zinc-550 block">ACENTOS</span>
                  <span className="text-zinc-300 font-bold">Acero & Ladrillo visto</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex items-center justify-center">
            <BeforeAfterSlider
              beforeImage="/images/remodeling_before.png"
              afterImage="/images/remodeling_after.png"
            />
          </div>
        </div>

        {/* 2. GALLERY GRID OF COMPLETED PROJECTS */}
        <h4 className="font-mono text-xs font-bold text-zinc-450 tracking-widest uppercase mb-8 flex items-center gap-2">
          <span>[ GRUPO DE EDIFICACIÓN / OBRAS CIVILES ]</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={proj.title}
              onClick={() => setSelectedProject(proj)}
              className="group cursor-pointer relative border-2 border-zinc-850 bg-zinc-900/10 hover:border-primary transition-all duration-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.5)] hover:shadow-[5px_5px_0px_0px_rgba(245,158,11,1)] hover:-translate-x-[2px] hover:-translate-y-[2px]"
            >
              {/* Image Frame */}
              <div className="relative h-64 w-full overflow-hidden bg-zinc-950 border-b-2 border-zinc-850 group-hover:border-zinc-800">
                <Image
                  src={proj.mainImage}
                  alt={proj.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Tech indicator overlay */}
                <div className="absolute top-4 left-4 bg-zinc-950/90 border border-zinc-800 px-2 py-0.5 font-mono text-[9px] text-zinc-400">
                  {proj.category}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent opacity-80" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-950/40">
                  <div className="bg-primary text-black p-3 border-2 border-black font-bold brutalist-shadow">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Description Block */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="font-mono text-[10px] text-zinc-550 font-bold">{proj.location}</span>
                  <span className="font-mono text-[10px] text-primary font-bold">{proj.year}</span>
                </div>
                <h5 className="text-xl font-black text-white group-hover:text-primary transition-colors tracking-tight uppercase">
                  {proj.title}
                </h5>
                <p className="text-zinc-450 text-xs mt-2 line-clamp-2 leading-relaxed">
                  {proj.desc}
                </p>
                <div className="flex gap-2 mt-4 items-center font-mono text-[9px] font-bold text-zinc-400">
                  <span className="border border-zinc-800 px-2 py-0.5 bg-zinc-900/60">ÁREA: {proj.area}</span>
                  <span className="text-primary group-hover:translate-x-1 transition-transform">➡ MÁS INFO</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 3. SHADCN DIALOG FOR PROJECT DETAIL GALLERY */}
      <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="max-w-4xl bg-zinc-950 border-2 border-zinc-800 text-white rounded-none p-6 md:p-8 overflow-y-auto max-h-[90vh]">
            <DialogHeader className="border-b border-zinc-850 pb-4 mb-6">
              <div className="flex flex-wrap gap-2 mb-2">
                {selectedProject.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="bg-primary/10 text-primary border border-primary/30 font-mono text-[9px] font-bold px-2 py-0.5"
                  >
                    {cert}
                  </span>
                ))}
              </div>
              <DialogTitle className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight leading-none mt-2">
                {selectedProject.title}
              </DialogTitle>
              <DialogDescription className="font-mono text-[10px] text-zinc-450 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-primary" /> {selectedProject.location} | [ HITOS DE OBRA ]
              </DialogDescription>
            </DialogHeader>

            {/* Slider / Carousel of photos */}
            <div className="relative w-full overflow-hidden border border-zinc-800 bg-zinc-900/40 p-2 mb-6">
              <Carousel className="w-full">
                <CarouselContent>
                  {selectedProject.images.map((img, index) => (
                    <CarouselItem key={index}>
                      <div className="relative h-[250px] md:h-[400px] w-full overflow-hidden">
                        <Image
                          src={img}
                          alt={`Detalle ${index + 1} de ${selectedProject.title}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 80vw"
                          className="object-cover"
                          priority
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="absolute bottom-4 right-12 z-20 flex gap-1">
                  <CarouselPrevious className="static bg-zinc-900 border border-zinc-700 text-white rounded-none w-8 h-8 hover:bg-zinc-800 hover:text-white translate-y-0" />
                  <CarouselNext className="static bg-zinc-900 border border-zinc-700 text-white rounded-none w-8 h-8 hover:bg-zinc-800 hover:text-white translate-y-0" />
                </div>
              </Carousel>
            </div>

            {/* Project Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6">
              
              {/* Description */}
              <div className="md:col-span-7">
                <h6 className="font-mono text-[11px] font-bold text-primary tracking-widest uppercase mb-3">[ RESUMEN DE OBRA ]</h6>
                <p className="text-zinc-350 text-sm leading-relaxed mb-6 font-sans">
                  {selectedProject.desc}
                </p>
                
                <h6 className="font-mono text-[11px] font-bold text-primary tracking-widest uppercase mb-3">[ ESPECIFICACIONES TÉCNICAS ]</h6>
                <div className="border border-zinc-900 font-mono text-xs divide-y divide-zinc-900">
                  {Object.entries(selectedProject.specs).map(([key, val]) => (
                    <div key={key} className="grid grid-cols-3 p-3 bg-zinc-950/40">
                      <span className="text-zinc-550 font-bold">{key.toUpperCase()}</span>
                      <span className="col-span-2 text-zinc-300">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar stats */}
              <div className="md:col-span-5 bg-zinc-900/25 border border-zinc-900 p-6 flex flex-col justify-between">
                <div className="space-y-4 font-mono text-xs">
                  <div>
                    <span className="text-zinc-550 block font-bold text-[10px]">CATEGORÍA</span>
                    <span className="text-white font-bold">{selectedProject.category}</span>
                  </div>
                  <div className="border-t border-zinc-900 pt-3">
                    <span className="text-zinc-550 block font-bold text-[10px]">DIRECCIÓN TÉCNICA</span>
                    <span className="text-white font-bold">KRONOS División Ingeniería</span>
                  </div>
                  <div className="border-t border-zinc-900 pt-3">
                    <span className="text-zinc-550 block font-bold text-[10px]">ÁREA DE CONSTRUCCIÓN</span>
                    <span className="text-white font-bold">{selectedProject.area}</span>
                  </div>
                  <div className="border-t border-zinc-900 pt-3">
                    <span className="text-zinc-550 block font-bold text-[10px]">AÑO DE FINALIZACIÓN</span>
                    <span className="text-white font-bold">{selectedProject.year}</span>
                  </div>
                </div>

                <div className="mt-8 border-t border-zinc-800 pt-4 flex items-center gap-3">
                  <div className="bg-primary text-black p-1.5 border border-black font-bold">
                    <Building className="w-4 h-4" />
                  </div>
                  <div className="text-[10px] leading-tight font-mono text-zinc-400">
                    <span className="text-white font-bold block">OBRA FINALIZADA</span>
                    Aprobación técnica municipal 100%
                  </div>
                </div>
              </div>

            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
