"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, UploadCloud, CheckCircle2, ArrowRight, Loader2, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");
  const [ticketId, setTicketId] = useState("");
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    tipoProyecto: "",
    presupuesto: "",
    superficie: "",
    descripcion: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre || !formData.email || !formData.tipoProyecto) {
      alert("Por favor completa los campos requeridos (Nombre, Email y Tipo de Proyecto)");
      return;
    }

    setFormState("submitting");

    // Simulate API call
    setTimeout(() => {
      const generatedId = `KRN-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketId(generatedId);
      setFormState("success");
    }, 2000);
  };

  return (
    <section id="cotizacion" className="relative w-full py-20 bg-background border-t-2 border-zinc-800">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 bottom-0 left-[8%] w-[1px] bg-zinc-800/40 hidden md:block" />
      <div className="absolute top-0 bottom-0 right-[8%] w-[1px] bg-zinc-800/40 hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b-2 border-zinc-800 pb-12 mb-16 gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase block mb-3">
              [ COTIZACIÓN & CONTACTO / DIRECTO ]
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none">
              INICIAR PROYECTO
            </h2>
          </div>
          <div className="max-w-md font-mono text-[10px] text-zinc-550 uppercase leading-relaxed">
            NUESTRO EQUIPO TÉCNICO EVALUARÁ TU PROPUESTA EN UN PLAZO MÁXIMO DE 48 HORAS HÁBILES PARA AGENDAR UNA INSPECCIÓN IN SITU O REUNIÓN VIRTUAL.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Tech Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between border-2 border-zinc-850 p-6 md:p-8 bg-zinc-950/50 backdrop-blur-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,0.5)] h-fit">
            <div>
              <span className="font-mono text-[10px] text-primary font-bold uppercase tracking-widest block mb-6">
                [ OFICINAS CENTRALES & DESPACHO ]
              </span>
              
              <div className="space-y-8">
                
                {/* Location */}
                <div className="flex gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 p-2.5 h-fit text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-zinc-550 block font-bold">DIRECCIÓN FÍSICA</span>
                    <p className="text-zinc-300 text-sm mt-1">
                      Calzada Acero 980, Zona Industrial Norte<br />
                      Guadalajara, Jalisco, CP 44800
                    </p>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 p-2.5 h-fit text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-zinc-550 block font-bold">TELÉFONOS DE INGENIERÍA</span>
                    <p className="text-zinc-300 text-sm mt-1">
                      +52 (33) 3892-0900 (Línea Central)<br />
                      +52 (33) 3892-0905 (Urgencias 24/7 Obras)
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 p-2.5 h-fit text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-zinc-550 block font-bold">CORREO ELECTRÓNICO</span>
                    <p className="text-zinc-300 text-sm mt-1">
                      proyectos@kronos-ingenieria.com<br />
                      licitaciones@kronos-ingenieria.com
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 p-2.5 h-fit text-primary">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-zinc-550 block font-bold">HORARIOS DE INSPECCIÓN</span>
                    <p className="text-zinc-300 text-sm mt-1">
                      Lunes a Viernes: 08:00 hrs – 18:00 hrs<br />
                      Sábados: 09:00 hrs – 13:00 hrs
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-12 border-t border-zinc-800 pt-6 font-mono text-[9px] text-zinc-500 space-y-1">
              <p>COORDINACIÓN TÉCNICA GENERAL: ING. DANIEL COVARRUBIAS</p>
              <p>LICENCIA CIVIL MUNICIPAL: REG-GTO-3891-B</p>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {formState === "idle" || formState === "submitting" ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 border-2 border-zinc-850 p-6 md:p-8 bg-zinc-950/20 backdrop-blur-sm"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                        NOMBRE COMPLETO *
                      </label>
                      <Input
                        type="text"
                        required
                        disabled={formState === "submitting"}
                        className="rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs py-5 text-white placeholder:text-zinc-600 focus-visible:ring-primary focus-visible:border-primary"
                        placeholder="ej. Arq. Carlos Mendoza"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                        EMPRESA (OPCIONAL)
                      </label>
                      <Input
                        type="text"
                        disabled={formState === "submitting"}
                        className="rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs py-5 text-white placeholder:text-zinc-600 focus-visible:ring-primary focus-visible:border-primary"
                        placeholder="ej. Nexus Desarrollos"
                        value={formData.empresa}
                        onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                        CORREO ELECTRÓNICO *
                      </label>
                      <Input
                        type="email"
                        required
                        disabled={formState === "submitting"}
                        className="rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs py-5 text-white placeholder:text-zinc-600 focus-visible:ring-primary focus-visible:border-primary"
                        placeholder="carlos@empresa.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                        TELÉFONO DE CONTACTO
                      </label>
                      <Input
                        type="tel"
                        disabled={formState === "submitting"}
                        className="rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs py-5 text-white placeholder:text-zinc-600 focus-visible:ring-primary focus-visible:border-primary"
                        placeholder="+52 33 0000 0000"
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                        TIPO DE PROYECTO *
                      </label>
                      <Select
                        disabled={formState === "submitting"}
                        value={formData.tipoProyecto}
                        onValueChange={(val) => setFormData({ ...formData, tipoProyecto: val })}
                      >
                        <SelectTrigger className="rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs py-5 text-zinc-300 focus:ring-primary focus:border-primary">
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-950 border border-zinc-800 text-white rounded-none">
                          <SelectItem value="civil" className="focus:bg-primary focus:text-black">Obra Civil</SelectItem>
                          <SelectItem value="arquitectura" className="focus:bg-primary focus:text-black">Arquitectura</SelectItem>
                          <SelectItem value="remodelacion" className="focus:bg-primary focus:text-black">Remodelación</SelectItem>
                          <SelectItem value="direccion" className="focus:bg-primary focus:text-black">Dirección de Obra</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                        PRESUPUESTO ESTIMADO
                      </label>
                      <Select
                        disabled={formState === "submitting"}
                        value={formData.presupuesto}
                        onValueChange={(val) => setFormData({ ...formData, presupuesto: val })}
                      >
                        <SelectTrigger className="rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs py-5 text-zinc-300 focus:ring-primary focus:border-primary">
                          <SelectValue placeholder="Rango de inversión" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-950 border border-zinc-800 text-white rounded-none">
                          <SelectItem value="low" className="focus:bg-primary focus:text-black">&lt; $1,000,000 MXN</SelectItem>
                          <SelectItem value="mid" className="focus:bg-primary focus:text-black">$1M - $5M MXN</SelectItem>
                          <SelectItem value="high" className="focus:bg-primary focus:text-black">$5M - $20M MXN</SelectItem>
                          <SelectItem value="massive" className="focus:bg-primary focus:text-black">&gt; $20M MXN</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                        SUPERFICIE (M² APROX.)
                      </label>
                      <Input
                        type="number"
                        disabled={formState === "submitting"}
                        className="rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs py-5 text-white placeholder:text-zinc-650 focus-visible:ring-primary focus-visible:border-primary"
                        placeholder="ej. 450"
                        value={formData.superficie}
                        onChange={(e) => setFormData({ ...formData, superficie: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                      DESCRIPCIÓN TÉCNICA DEL REQUERIMIENTO *
                    </label>
                    <textarea
                      required
                      rows={4}
                      disabled={formState === "submitting"}
                      className="flex w-full rounded-none border-2 border-zinc-850 bg-zinc-900/30 font-mono text-xs p-3 text-white placeholder:text-zinc-600 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Indica las especificaciones principales, plazos deseados de ejecución y normativas específicas requeridas..."
                      value={formData.descripcion}
                      onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    />
                  </div>

                  {/* Drag and drop placeholder styled as structural schematic */}
                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 font-bold block mb-2">
                      DOCUMENTACIÓN Y PLANOS (MOCKUP CARGA)
                    </span>
                    <div className="border-2 border-dashed border-zinc-800 bg-zinc-950/50 p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary transition-colors">
                      <UploadCloud className="w-8 h-8 text-zinc-500 mb-2 group-hover:text-primary" />
                      <span className="font-mono text-[10px] text-zinc-400 font-bold">
                        ARRASTRAR PLANOS (PDF, DWG) O HAZ CLIC PARA NAVEGAR
                      </span>
                      <span className="font-mono text-[8px] text-zinc-600 mt-1">
                        TAMAÑO MÁXIMO DE CARGA: 45MB
                      </span>
                    </div>
                  </div>

                  {/* Submit button */}
                  <Button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="w-full rounded-none bg-primary text-primary-foreground font-mono text-xs font-bold py-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                  >
                    {formState === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        PROCESANDO REQUERIMIENTO...
                      </>
                    ) : (
                      <>
                        ENVIAR SOLICITUD DE COTIZACIÓN
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-2 border-primary bg-zinc-950 p-8 text-center flex flex-col items-center justify-center min-h-[450px] shadow-[4px_4px_0px_0px_rgba(245,158,11,1)]"
                >
                  <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-2">
                    ¡Solicitud Recibida!
                  </h3>
                  <p className="text-zinc-400 text-sm max-w-md mb-8">
                    Tu solicitud ha sido ingresada en nuestra base de datos técnica. Un ingeniero revisará los planos y la descripción para agendar la primera evaluación.
                  </p>
                  
                  <div className="bg-zinc-900 border border-zinc-800 p-4 font-mono text-xs text-left w-full max-w-sm mb-8">
                    <div className="flex justify-between text-[10px] text-zinc-550 border-b border-zinc-800 pb-2 mb-2">
                      <span>DATOS DE EXPEDIENTE</span>
                      <span>KRONOS LOGS</span>
                    </div>
                    <p className="text-zinc-300 font-bold">CÓDIGO DE TICKETING: <span className="text-primary">{ticketId}</span></p>
                    <p className="text-zinc-300 mt-1">ESTADO: <span className="text-emerald-500 font-bold">REGISTRADO / COLA DE ESPERA</span></p>
                    <p className="text-zinc-350 text-[10px] mt-2">Se ha enviado una notificación automática a {formData.email}</p>
                  </div>

                  <Button
                    onClick={() => {
                      setFormState("idle");
                      setFormData({
                        nombre: "",
                        empresa: "",
                        email: "",
                        telefono: "",
                        tipoProyecto: "",
                        presupuesto: "",
                        superficie: "",
                        descripcion: "",
                      });
                    }}
                    className="rounded-none border border-zinc-700 bg-transparent text-white font-mono text-xs font-bold px-6 py-5 hover:bg-zinc-900 transition-colors"
                  >
                    CREAR NUEVA SOLICITUD
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
