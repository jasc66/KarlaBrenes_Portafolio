import { experiencia } from "@/lib/perfil"

export default function Experience() {
  return (
    <section id="experiencia" aria-labelledby="t-experiencia" className="seccion">
      <h2 id="t-experiencia" className="seccion-titulo">
        Experiencia
      </h2>
      <div className="seccion-cuerpo">
        <table className="registro">
          <caption className="sr-only">Experiencia laboral, de la más reciente a la más antigua</caption>
          <thead>
            <tr>
              <th scope="col" className="w-32">periodo</th>
              <th scope="col">entidad</th>
              <th scope="col">qué hice</th>
              <th scope="col" className="w-44">stack</th>
            </tr>
          </thead>
          <tbody>
            {experiencia.map((e) => (
              <tr key={e.entidad}>
                <td data-campo="periodo" className="font-mono text-sm whitespace-nowrap">
                  {e.periodo}
                </td>
                <td data-campo="entidad">
                  <span className="block font-semibold">{e.entidad}</span>
                  <span className="text-sm text-pizarra">{e.puesto}</span>
                </td>
                <td data-campo="qué hice" className="max-w-prose leading-relaxed">
                  {e.descripcion}
                </td>
                <td data-campo="stack">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías">
                    {e.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
