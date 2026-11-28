import { herramientas } from "@/lib/perfil"

export default function Skills() {
  return (
    <section id="herramientas" aria-labelledby="t-herramientas" className="seccion">
      <h2 id="t-herramientas" className="seccion-titulo">
        Herramientas
      </h2>
      <div className="seccion-cuerpo">
        <dl className="grid sm:grid-cols-2">
          {herramientas.map((h) => (
            <div key={h.nombre} className="border-t border-linea py-4 sm:pr-8">
              <dt className="font-mono font-medium">{h.nombre}</dt>
              <dd className="mt-1 text-pizarra">{h.contexto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
