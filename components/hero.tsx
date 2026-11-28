import { ficha, perfil } from "@/lib/perfil"

export default function Hero() {
  return (
    <section aria-labelledby="titulo-principal" className="grid items-center gap-12 py-12 md:grid-cols-12 md:gap-12 md:py-20">
      <div className="md:col-span-7 lg:col-span-8">
        <h1
          id="titulo-principal"
          className="text-balance text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[3.4rem] lg:text-[4.2rem]"
        >
          {perfil.nombre},
          <br />
          <span className="font-normal text-pizarra">{perfil.rol}.</span>
        </h1>

        <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-tinta sm:text-xl">{perfil.bajada}</p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={`mailto:${perfil.correo}`} className="boton">
            Escribirme por correo
          </a>
          <a href="#experiencia" className="enlace inline-flex min-h-[44px] items-center">
            Ver experiencia
          </a>
        </div>
      </div>

      {/* Elemento memorable: la ficha tipo registro */}
      <figure className="mx-auto w-full max-w-sm md:col-span-5 md:max-w-none lg:col-span-4">
        <div className="border border-tinta bg-bruma p-2">
          <img
            src={perfil.foto}
            alt={`Retrato de ${perfil.nombreCompleto}`}
            fetchPriority="high"
            width={480}
            height={600}
            className="aspect-[4/5] w-full object-cover grayscale-[15%]"
          />
        </div>
        <figcaption>
          <dl className="mt-0 border-x border-b border-tinta">
            {ficha.map((f) => (
              <div
                key={f.campo}
                className="grid grid-cols-[6rem_1fr] border-t border-linea first:border-t-0"
              >
                <dt className="etiqueta border-r border-linea px-3 py-2">{f.campo}</dt>
                <dd className="px-3 py-2 font-mono text-[0.8125rem] text-tinta">{f.valor}</dd>
              </div>
            ))}
          </dl>
        </figcaption>
      </figure>
    </section>
  )
}
