import { referencias } from "@/lib/perfil"

export default function References() {
  return (
    <section id="referencias" aria-labelledby="t-referencias" className="seccion">
      <h2 id="t-referencias" className="seccion-titulo">
        Referencias
      </h2>
      <div className="seccion-cuerpo">
        <ul className="grid gap-x-8 sm:grid-cols-3">
          {referencias.map((r) => (
            <li key={r.nombre} className="border-t border-linea py-4">
              <p className="font-semibold">{r.nombre}</p>
              <p className="text-sm text-pizarra">{r.puesto}</p>
              <p className="etiqueta mt-1">{r.empresa}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-pizarra">Los teléfonos de contacto se comparten a solicitud.</p>
      </div>
    </section>
  )
}
