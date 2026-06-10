"use client";

import { useState } from "react";
import Link from "next/link";
import { Hammer, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeProjects = 14;

  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b-2 border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-primary text-black p-2 border-2 border-black font-bold flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Hammer className="w-5 h-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-xl md:text-2xl font-black tracking-tighter text-white group-hover:text-primary transition-colors">
              KRONOS
            </span>
            <span className="font-mono text-[9px] font-bold text-zinc-500 tracking-widest uppercase mt-0.5">
              EST. 2001 / ING & CONST
            </span>
          </div>
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex items-center gap-8">
          {[
            { name: "SERVICIOS", href: "#servicios" },
            { name: "PORTAFOLIO", href: "#portafolio" },
            { name: "MÉTRICAS", href: "#metricas" },
            { name: "COTIZACIÓN", href: "#cotizacion" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-mono text-xs font-bold text-zinc-400 hover:text-white tracking-widest transition-colors relative py-2 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Tech indicator and CTA - Desktop */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-2 border border-zinc-850 px-3 py-1.5 font-mono text-[10px] text-zinc-400">
            <span className="w-2.5 h-2.5 bg-amber-500 animate-pulse" />
            <span className="tracking-wider">PROYECTOS ACTIVOS: {activeProjects}</span>
          </div>

          <Button
            asChild
            className="rounded-none bg-primary text-primary-foreground font-mono text-xs font-bold px-5 py-5 border border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            <Link href="#cotizacion">PEDIR COTIZACIÓN</Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-4 lg:hidden">
          <div className="flex items-center gap-1.5 border border-zinc-800 px-2.5 py-1 font-mono text-[9px] text-zinc-400">
            <span className="w-2 h-2 bg-amber-500 animate-pulse" />
            <span>ACTIVOS: {activeProjects}</span>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-zinc-400 hover:text-white p-2 border border-zinc-850 bg-zinc-900 rounded-none"
            aria-label="Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden w-full border-t border-zinc-800 bg-background px-4 py-6 flex flex-col gap-6">
          <nav className="flex flex-col gap-4">
            {[
              { name: "SERVICIOS", href: "#servicios" },
              { name: "PORTAFOLIO", href: "#portafolio" },
              { name: "MÉTRICAS", href: "#metricas" },
              { name: "COTIZACIÓN", href: "#cotizacion" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="font-mono text-sm font-bold text-zinc-400 hover:text-white tracking-widest py-1.5 border-b border-zinc-900"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <Button
            asChild
            className="w-full rounded-none bg-primary text-primary-foreground font-mono text-xs font-bold py-5 border border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            onClick={() => setIsOpen(false)}
          >
            <Link href="#cotizacion">PEDIR COTIZACIÓN</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
