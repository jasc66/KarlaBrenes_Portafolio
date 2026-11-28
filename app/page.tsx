import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Education from "@/components/education"
import Skills from "@/components/skills"
import Certifications from "@/components/certifications"
import References from "@/components/references"
import Contact from "@/components/contact"
import { perfil } from "@/lib/perfil"

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-tinta focus:px-4 focus:py-3 focus:text-papel"
      >
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido" tabIndex={-1} className="focus:outline-none">
        <div className="contenedor">
          <Hero />
          <About />
          <Experience />
          <Education />
          <Skills />
          <Certifications />
          <References />
        </div>
        <Contact />
      </main>

      <footer className="bg-tinta text-papel/80">
        <div className="contenedor flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {perfil.nombreCompleto}
          </p>
          <p className="font-mono text-xs">{perfil.ubicacion}, Costa Rica</p>
        </div>
      </footer>
    </>
  )
}
