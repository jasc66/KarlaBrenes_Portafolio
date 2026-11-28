import { formacion } from "@/lib/perfil"

export default function Education() {
  return (
    <section id="formacion" aria-labelledby="t-formacion" className="seccion">
      <h2 id="t-formacion" className="seccion-titulo">
        Formación
      </h2>
      <div className="seccion-cuerpo">
        <table className="registro">
          <caption className="sr-only">Formación académica</caption>
          <thead>
            <tr>
              <th scope="col" className="w-32">periodo</th>
              <th scope="col">título</th>
              <th scope="col">institución</th>
              <th scope="col" className="w-32">estado</th>
            </tr>
          </thead>
          <tbody>
            {formacion.map((f) => (
              <tr key={f.titulo}>
                <td data-campo="periodo" className="font-mono text-sm whitespace-nowrap">
                  {f.periodo}
                </td>
                <td data-campo="título" className="font-semibold">
                  {f.titulo}
                </td>
                <td data-campo="institución">{f.institucion}</td>
                <td data-campo="estado">
                  <span className={f.estado === "En curso" ? "chip border-ambar text-ambar" : "chip"}>
                    {f.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
