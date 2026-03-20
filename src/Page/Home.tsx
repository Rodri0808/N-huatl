import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Logo from "/logo.png"


export default function Home() {
  return (
    <div className="relative isolate px-6 lg:px-8  bg-gradient-to-b from-cyan-50 via-white to-gray-100 min-h-screen">
        
        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:py-28">

          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
          <img
                alt=""
                src={Logo}
                className="h-40 w-auto"
              />
          
          </div>

          <div className="text-center">
            <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
            ¡Bienvenido a Yo Hablo Náhuatl!
            </h1>
            <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            Sumérgete en la riqueza de la Lengua y Cultura Náhuatl de la Huasteca Hidalguense. Aquí encontrarás un espacio dedicado a preservar y difundir el conocimiento Ancestral de nuestras raíces.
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
