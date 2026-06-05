import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Stats } from "@/components/sections/stats";
import { Portfolio } from "@/components/sections/portfolio";
import { Contact } from "@/components/sections/contact";
import { Hammer, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <Hero />
        <Services />
        <Stats />
        <Portfolio />
        <Contact />
      </main>
      
      {/* Brutalist Industrial Footer */}
      <footer className="w-full bg-zinc-950 border-t-2 border-zinc-800 py-12 px-4 sm:px-6 lg:px-8 font-mono relative">
        {/* Noise overlay */}
        <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none z-10" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-20">
          
          {/* Col 1: Brand & Copyright */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary text-black p-2 border border-black font-bold flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                <Hammer className="w-4 h-4" />
              </div>
              <span className="text-xl font-black text-white tracking-tighter">KRONOS</span>
            </div>
            <p className="text-zinc-500 text-[10px] leading-relaxed max-w-sm">
              KRONOS CONSTRUCCIÓN E INGENIERÍA S.A. DE C.V.<br />
              CIMENTANDO EL MAÑANA DESDE 2001. REGISTRO COMERCIAL NACIONAL SOC: 00982-K.
            </p>
            <p className="text-zinc-600 text-[9px]">
              © {new Date().getFullYear()} KRONOS. TODOS LOS DERECHOS RESERVADOS.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h6 className="text-[10px] font-bold text-primary tracking-widest uppercase">[ NAVEGACIÓN ]</h6>
            <ul className="text-xs space-y-2 text-zinc-450">
              <li>
                <Link href="#servicios" className="hover:text-white transition-colors">DIVISIÓN SERVICIOS</Link>
              </li>
              <li>
                <Link href="#portafolio" className="hover:text-white transition-colors">PORTAFOLIO DE OBRAS</Link>
              </li>
              <li>
                <Link href="#metricas" className="hover:text-white transition-colors">MÉTRICAS Y AVALES</Link>
              </li>
              <li>
                <Link href="#cotizacion" className="hover:text-white transition-colors">PEDIR PRESUPUESTO</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Certifications Badge Grid */}
          <div className="md:col-span-4 space-y-4">
            <h6 className="text-[10px] font-bold text-primary tracking-widest uppercase">[ CERTIFICACIONES / REGISTROS ]</h6>
            <div className="grid grid-cols-2 gap-2 text-[9px] font-bold text-zinc-450">
              <div className="border border-zinc-900 bg-zinc-950 p-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>ISO 9001: CALIDAD</span>
              </div>
              <div className="border border-zinc-900 bg-zinc-950 p-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>ISO 14001: M. AMB.</span>
              </div>
              <div className="border border-zinc-900 bg-zinc-950 p-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>ISO 45001: SEGURIDAD</span>
              </div>
              <div className="border border-zinc-900 bg-zinc-950 p-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>LEED INGENIERÍA</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
