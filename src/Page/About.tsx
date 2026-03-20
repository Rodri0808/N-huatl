export default function About() {
  return (
    <div className="relative isolate px-6 lg:px-8  bg-gradient-to-b from-cyan-50 via-white to-gray-100 min-h-screen">
            <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:py-28">
                
            <div className="text-center">
            <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
            ¿Quienes somos?
            </h1>
            <p className="mt-8 text-base leading-7 text-gray-500 max-w-6xl">
            Somos un equipo apasionado por la cultura y la lengua Náhuatl de la región de la Huasteca Hidalguense. Nuestro objetivo es crear una plataforma accesible y atractiva para que cualquier persona interesada pueda aprender, practicar y conectar con este idioma milenario. Creemos firmemente que el lenguaje es el pilar de la identidad cultural y que su preservación es vital para las futuras generaciones.

Nos dedicamos a recopilar, organizar y presentar palabras y frases cotidianas en Náhuatl, acompañadas de sus traducciones al español y, lo más importante, de audios de hablantes nativos. Esto facilita una inmersión auténtica y ayuda a los estudiantes a comprender la pronunciación correcta y el contexto cultural de cada término. ¡Únete a nosotros en este viaje de aprendizaje y redescubrimiento!
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="rounded-md bg-amber-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Comenzar
              </a>
              <a href="#" className="text-sm/6 font-semibold text-gray-900">
                Sobre Nosotros <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
            </div>
        </div>
  );
}
