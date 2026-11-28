import { certificaciones, idiomas } from "@/lib/perfil"

export default function Certifications() {
  return (
    <section id="certificaciones" aria-labelledby="t-certificaciones" className="seccion">
      <h2 id="t-certificaciones" className="seccion-titulo">
        Certificaciones e idiomas
      </h2>
      <div className="seccion-cuerpo grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="etiqueta mb-2">certificaciones</h3>
          <dl>
            {certificaciones.map((c) => (
              <div key={c.nombre} className="flex justify-between gap-4 border-t border-linea py-3">
                <dt className="font-medium">{c.nombre}</dt>
                <dd className="font-mono text-sm text-pizarra">{c.anio}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="etiqueta mb-2">idiomas</h3>
          <dl>
            {idiomas.map((i) => (
              <div key={i.nombre} className="flex justify-between gap-4 border-t border-linea py-3">
                <dt className="font-medium">{i.nombre}</dt>
                <dd className="font-mono text-sm text-pizarra">{i.nivel}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
