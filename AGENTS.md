<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Prompt de Sistema: Landing Page Empresa de Construcción

## Contexto y Rol
Actúa como un Desarrollador Frontend Senior. Necesito que construyas un sitio web sólido, claro y orientado a conversiones para una empresa de construcción e ingeniería. Usa Next.js, TypeScript, Tailwind CSS, shadcn/ui y Framer Motion.

## Entrada
Revisa las capturas de pantalla proporcionadas. Utiliza esa arquitectura de la información, enfocándote en mostrar obras terminadas y generar confianza en el usuario corporativo o residencial.

## Requisitos Técnicos
- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS.
- **Componentes:** `shadcn/ui` para tarjetas de proyectos, modales con galerías de fotos de las obras, insignias (badges) para certificaciones y formularios para cotizaciones.
- **Animaciones:** `Framer Motion` para dar una sensación de construcción y solidez. Elementos que entran desde los laterales (slide-in) y contadores animados (ej. "Años de experiencia: 0 a 25").

## Secciones Obligatorias
1. **Hero Section:** Imagen o video de dron de una obra en construcción o edificio terminado. Título fuerte ("Construimos el futuro, hoy") y botones duales ("Nuestros Proyectos" y "Pedir Presupuesto").
2. **Servicios:** Grid de 3 o 4 columnas destacando Construcción Civil, Remodelaciones, Arquitectura, y Dirección de Obra.
3. **Portafolio de Obras:** Una galería de imágenes (estilo masonry o grid cuadrado) mostrando fotos de antes y después, o de proyectos finalizados.
4. **Métricas de Confianza:** Contadores animados (Proyectos completados, Años de experiencia, Maquinaria propia).
5. **Contacto / Cotización:** Formulario detallado para que los clientes describan su proyecto, permitiendo adjuntar información o seleccionar el tipo de servicio.

## Instrucción de Diseño
Debe transmitir fuerza, precisión y seguridad. Paleta de colores industrial: Amarillos/naranjas de seguridad (como los cascos), gris asfalto, negro y blanco. Estructuras cuadriculadas, líneas rectas, tipografías sin remates (Sans-serif) gruesas y muy legibles.

## Directiva Estricta de Diseño: Anti-Plantilla (No "Vibecoding")

Tu objetivo principal es evitar a toda costa que el sitio parezca un "template genérico" o una estructura de bloques predecible. Para lograr un diseño verdaderamente único, moderno y de calidad "Awwwards", debes aplicar rigurosamente las siguientes reglas:

* **Rompe la Simetría:** Evita el clásico layout de "texto a la izquierda, imagen a la derecha" o las típicas grillas de 3 columnas de características. Utiliza estructuras asimétricas, elementos superpuestos (overlapping) y un uso audaz del espacio negativo (white space).
* **Tipografía como Elemento Gráfico:** Usa un contraste extremo en la tipografía. Mezcla tamaños gigantescos para los encabezados con textos de cuerpo muy pequeños pero ultra-legibles. Si la fuente lo permite, juega con el tracking (espaciado entre letras) y el interlineado para darle un toque editorial.
* **Desdibuja la Grilla:** Aunque utilices Tailwind CSS, no te limites a la grilla de 12 columnas estática. Usa anchos variables (`w-fit`, porcentajes inusuales, `max-w-prose`) para que el contenido fluya de manera orgánica e inesperada.
* **Personalización de shadcn/ui:** Prohibido usar los componentes tal como vienen "de fábrica". Modifica los bordes (por ejemplo, hazlos completamente cuadrados o exageradamente redondeados según el rubro), cambia los estilos de sombra (`box-shadow` suaves y amplias) y ajusta los paddings internos para darles una identidad única.
* **Animaciones Inesperadas (Framer Motion):** Ve mucho más allá del simple "fade-in". Implementa revelaciones de texto por palabras o caracteres, elementos de la UI que reaccionan a la posición del cursor, scroll hijacking suave, o imágenes con máscaras animadas. El sitio debe sentirse táctil y vivo.
* **Color y Textura:** Evita los fondos sólidos y planos que se ven baratos. Utiliza sutiles gradientes de ruido (noise gradients), mallas de colores suaves (mesh gradients) o bloques de color contrastantes que dividan las secciones con diagonales o formas abstractas.