import { perfil } from "@/lib/perfil"

const canales = [
  { campo: "whatsapp", valor: perfil.whatsappVisible, href: `https://wa.me/${perfil.whatsapp}` },
  { campo: "linkedin", valor: "in/karlabrenescampos", href: perfil.linkedin },
  { campo: "instagram", valor: "@karlabrenescampos", href: perfil.instagram },
]

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="t-contacto" className="sobre-oscuro bg-petroleo-hondo text-papel">
      <div className="contenedor grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <h2 id="t-contacto" className="text-2xl font-semibold tracking-tight md:col-span-3 md:text-[1.6rem]">
          Contacto
        </h2>
        <div className="md:col-span-9">
          <p className="max-w-xl text-lg text-[#C9DCDD]">
            Para una oportunidad laboral o un proyecto, escríbeme por correo. Respondo desde Pérez Zeledón.
          </p>
          <a
            href={`mailto:${perfil.correo}`}
            className="mt-6 inline-block break-all text-2xl font-semibold text-papel underline decoration-papel/40 decoration-2 underline-offset-[0.25em] hover:decoration-papel sm:text-4xl lg:text-5xl"
          >
            {perfil.correo}
          </a>

          <dl className="mt-12 grid max-w-2xl sm:grid-cols-3">
            {canales.map((c) => (
              <div key={c.campo} className="border-t border-papel/40 py-3 sm:pr-6">
                <dt className="font-mono text-[0.8125rem] text-[#C9DCDD]">{c.campo}</dt>
                <dd>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-papel underline decoration-papel/40 hover:decoration-papel"
                  >
                    {c.valor}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
