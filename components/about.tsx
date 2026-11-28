import { perfil } from "@/lib/perfil"

export default function About() {
  return (
    <section id="perfil" aria-labelledby="t-perfil" className="seccion">
      <h2 id="t-perfil" className="seccion-titulo">
        Perfil
      </h2>
      <div className="seccion-cuerpo grid gap-10 lg:grid-cols-9">
        <p className="text-xl leading-relaxed lg:col-span-6">{perfil.objetivo}</p>
        <div className="lg:col-span-3">
          <h3 className="etiqueta mb-3">forma de trabajar</h3>
          <ul className="space-y-1.5">
            {perfil.formaDeTrabajar.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
