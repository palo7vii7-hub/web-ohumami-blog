"use client";

import React from 'react';

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen font-sans antialiased selection:bg-red-600 selection:text-white">
      
      {/* 1. MENÚ DE NAVEGACIÓN */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-red-950/40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Nombre */}
          <div className="text-2xl font-black tracking-wider text-red-600 cursor-pointer hover:text-red-500 transition-colors">
            MI_NEXUS<span className="text-white">.</span>
          </div>
          
          {/* Enlaces */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
            <a href="#home" className="text-red-500 hover:text-white transition-colors">Home</a>
            <a href="#sobre-mi" className="text-gray-400 hover:text-red-500 transition-colors">Sobre Mí</a>
            <a href="#productos" className="text-gray-400 hover:text-red-500 transition-colors">Productos</a>
            <a href="#contacto" className="text-gray-400 hover:text-red-500 transition-colors">Contactos</a>
          </nav>

          {/* Botón de Acción Rápida */}
          <button className="bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-red-900/30">
            Empezar
          </button>
        </div>
      </header>

      {/* 2. HERO SECTION (FULL WIDTH) */}
      <section id="home" className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-black to-black">
        {/* Decoración geométrica de fondo */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f0909_1px,transparent_1px),linear-gradient(to_bottom,#1f0909_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block text-xs font-bold tracking-widest text-red-500 uppercase bg-red-950/50 px-4 py-1.5 rounded-full border border-red-900/40 mb-6 animate-pulse">
            Next.js + VS Code Experiment
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
            Bienvenido a tu nuevo proyecto web.
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Esta es una landing page base diseñada para poner a prueba tus habilidades de inspección de código. Encuentra los textos, cambia los colores y hazla tuya.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#productos" className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3.5 rounded-lg transition-colors text-center">
              Explorar Productos
            </a>
            <a href="#sobre-mi" className="bg-transparent hover:bg-neutral-900 text-white border border-neutral-800 hover:border-red-900 font-semibold px-8 py-3.5 rounded-lg transition-all text-center">
              Saber más
            </a>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN DINÁMICA (Efecto Hover y Movimiento Suave) */}
      <section id="sobre-mi" className="py-24 px-6 border-t border-neutral-900 bg-gradient-to-b from-black to-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Sección con Movimiento Dinámico</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Pasa el cursor por encima de las tarjetas para ver el efecto de elevación, cambio de color y sombras dinámicas en granate.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tarjeta 1 */}
            <div className="group relative bg-neutral-900/40 border border-neutral-800/60 rounded-2xl p-8 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-red-700/50 hover:shadow-[0_10px_30px_rgba(153,27,27,0.15)]">
              <div className="w-12 h-12 rounded-xl bg-red-950/50 border border-red-900/60 flex items-center justify-center text-red-500 text-xl font-bold mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                01
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-red-400 transition-colors">Estructura Modular</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit unde laboriosam sequi temporibus aut.</p>
            </div>

            {/* Tarjeta 2 */}
            <div className="group relative bg-neutral-900/40 border border-neutral-800/60 rounded-2xl p-8 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-red-700/50 hover:shadow-[0_10px_30px_rgba(153,27,27,0.15)]">
              <div className="w-12 h-12 rounded-xl bg-red-950/50 border border-red-900/60 flex items-center justify-center text-red-500 text-xl font-bold mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                02
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-red-400 transition-colors">Estilos Fluidos</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Estilos rápidos creados con clases utilitarias. Ideales para experimentar con la paleta oscura y granate.</p>
            </div>

            {/* Tarjeta 3 */}
            <div className="group relative bg-neutral-900/40 border border-neutral-800/60 rounded-2xl p-8 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-red-700/50 hover:shadow-[0_10px_30px_rgba(153,27,27,0.15)]">
              <div className="w-12 h-12 rounded-xl bg-red-950/50 border border-red-900/60 flex items-center justify-center text-red-500 text-xl font-bold mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                03
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-red-400 transition-colors">Interactividad</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Modifica los selectores `hover:` en tu código para cambiar la reacción de los componentes al pasar el mouse.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN NEWSLETTER */}
      <section id="productos" className="py-20 px-6 bg-gradient-to-b from-neutral-950 to-black relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-950/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-neutral-900 to-neutral-950 border border-red-950 rounded-3xl p-10 md:p-16 text-center relative z-10">
          <h2 className="text-3xl font-bold mb-4">Únete a la Newsletter</h2>
          <p className="text-gray-400 max-w-md mx-auto mb-8 text-sm md:text-base">
            Introduce tu correo electrónico ficticio para probar cómo interactúan los formularios y botones de suscripción.
          </p>
          
          <form onSubmit={(e) => e.preventDefault()} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="tu-email@ejemplo.com" 
              className="flex-1 bg-black border border-neutral-800 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-xl px-5 py-3 text-sm text-white placeholder-gray-600 outline-none transition-all"
              required
            />
            <button 
              type="submit" 
              className="bg-red-700 hover:bg-red-600 active:bg-red-800 text-white font-medium text-sm px-6 py-3 rounded-xl transition-colors shrink-0"
            >
              Suscribirme
            </button>
          </form>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer id="contacto" className="bg-black border-t border-neutral-900 pt-16 pb-12 px-6 text-sm text-gray-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Info proyecto */}
          <div className="md:col-span-1">
            <span className="text-lg font-bold text-white tracking-wider block mb-4">PROYECTO LAB</span>
            <p className="text-gray-400 leading-relaxed mb-4">
              Una plantilla de pruebas interactiva construida con Next.js, React y Tailwind CSS.
            </p>
          </div>

          {/* Enlaces rápidos simulados */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-4">Explorar</h4>
            <ul className="space-y-2.5">
              <li><a href="#home" className="hover:text-red-500 transition-colors">Volver arriba</a></li>
              <li><a href="#sobre-mi" className="hover:text-red-500 transition-colors">Sección dinámica</a></li>
              <li><a href="#productos" className="hover:text-red-500 transition-colors">Área Newsletter</a></li>
            </ul>
          </div>

          {/* Datos de contacto inventados */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-4">Contacto</h4>
            <ul className="space-y-2.5 text-gray-400">
              <li>📍 Calle Falsa 123, Madrid</li>
              <li>📞 +34 600 000 000</li>
              <li>✉️ info@tuproyectonext.com</li>
            </ul>
          </div>

          {/* Redes Sociales ficticias */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-4">Síguenos</h4>
            <div className="flex space-x-4 pt-1">
              <a href="#" className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-600 transition-all">TW</a>
              <a href="#" className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-600 transition-all">IG</a>
              <a href="#" className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-600 transition-all">LN</a>
              <a href="#" className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-600 transition-all">YT</a>
            </div>
          </div>
        </div>

        {/* Barra inferior de copyright */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-neutral-900/60 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 Proyecto Lab. Creado para experimentar en VS Code.</p>
          <div className="space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
          </div>
        </div>
      </footer>

    </div>
  );
}