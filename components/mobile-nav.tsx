"use client"

import { useState } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { navegacion, perfil } from "@/lib/perfil"

export function MobileNav() {
  const [abierto, setAbierto] = useState(false)

  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 border border-tinta px-3 font-mono text-sm md:hidden"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          menú
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85vw] max-w-sm border-l border-tinta bg-papel p-6">
        <SheetHeader>
          <SheetTitle className="text-left font-mono text-sm font-normal text-pizarra">navegación</SheetTitle>
        </SheetHeader>
        <nav aria-label="Principal móvil" className="mt-6">
          <ul>
            {navegacion.map((l) => (
              <li key={l.href} className="border-t border-linea last:border-b">
                <a
                  href={l.href}
                  onClick={() => setAbierto(false)}
                  className="flex min-h-[52px] items-center text-xl font-medium text-tinta no-underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${perfil.correo}`} className="boton mt-8 w-full justify-center">
            Escribirme por correo
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
