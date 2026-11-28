import { MobileNav } from "@/components/mobile-nav"
import { navegacion, perfil } from "@/lib/perfil"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-tinta bg-papel">
      <div className="contenedor flex h-[var(--header-h)] items-center justify-between gap-6">
        <a
          href="#"
          className="inline-flex min-h-[44px] items-center gap-3 font-mono text-sm font-medium text-tinta no-underline"
        >
          <img src="/marca/icono.svg" alt="" width={32} height={32} className="h-8 w-8" />
          karla.brenes
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navegacion.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center text-sm text-tinta no-underline hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${perfil.correo}`} className="boton text-sm">
                Escribirme <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </nav>

        <MobileNav />
      </div>
    </header>
  )
}
