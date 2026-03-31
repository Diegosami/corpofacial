import Image from "next/image";
import RevealWrapper from "@/components/RevealWrapper";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const WA = `https://wa.me/573234288406?text=${encodeURIComponent("Hola CorpoFacial, quiero agendar una cita")}`;
const IG = "https://www.instagram.com/corpofacial_/";

function WAIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function IGIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

const tratamientos = [
  { n: "Limpieza Facial Profunda",    d: "Eliminación de impurezas, puntos negros y células muertas con tecnología profesional." },
  { n: "Hidratación y Nutrición",     d: "Tratamientos intensivos para restaurar la barrera cutánea y lograr piel radiante." },
  { n: "Tratamiento Antimanchas",     d: "Reducción visible de manchas, hiperpigmentación y melasma con activos de alta concentración." },
  { n: "Radiofrecuencia Facial",      d: "Reafirmación y lifting no invasivo. Estimula el colágeno para una piel más firme y joven." },
  { n: "Diseño de Cejas",             d: "Perfilado personalizado según tu morfología facial. Cejas perfectas y simétricas." },
  { n: "Extensión de Pestañas",       d: "Técnica rusa y clásica con fibras premium. Mayor volumen y curvatura natural." },
  { n: "Tratamientos Corporales",     d: "Reductivos, moldeadores y anticelulíticos. Resultados visibles desde la primera sesión." },
  { n: "Peeling Químico",             d: "Renovación celular profunda para una piel más uniforme, luminosa y rejuvenecida." },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ══ HERO — claro y femenino con foto fondo ══ */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1800&q=85&auto=format&fit=crop&fm=webp"
          alt="CorpoFacial estética y spa Pereira"
          fill className="object-cover" priority sizes="100vw"
        />
        <div className="absolute inset-0" style={{
          background: "linear-gradient(to top, rgba(61,26,30,0.92) 0%, rgba(61,26,30,0.5) 50%, rgba(201,132,142,0.15) 100%)"
        }} />

        {/* Badge 5★ */}
        <div className="absolute top-24 right-8 md:right-14 rounded-2xl px-5 py-4 text-center"
          style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.2)" }}>
          <div className="flex gap-0.5 justify-center mb-1">
            {[...Array(5)].map((_,i) => <span key={i} style={{ color: "#f59e0b", fontSize: "0.75rem" }}>★</span>)}
          </div>
          <p className="f-serif text-white font-medium" style={{ fontSize: "1.1rem" }}>5.0</p>
          <p className="f-sans" style={{ fontSize: "0.5rem", color: "rgba(255,255,255,0.55)", letterSpacing: "0.1em" }}>183 RESEÑAS</p>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-14 pb-20 md:pb-28">
          <RevealWrapper delay={1}>
            <p className="label-white mb-5">Estética · Academia · Insumos · Pereira</p>
          </RevealWrapper>
          <RevealWrapper delay={2}>
            <h1 className="f-serif text-white leading-[0.95]"
              style={{ fontSize: "clamp(3.2rem,8.5vw,7.5rem)", fontWeight: 400 }}>
              Tu belleza,<br />
              <em style={{ color: "var(--rose-light)" }}>perfeccionada.</em>
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={3}>
            <p className="f-sans mt-6 mb-10" style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", maxWidth: "32rem", lineHeight: "1.9" }}>
              Tratamientos faciales y corporales de alta gama, academia de belleza certificada
              e insumos profesionales. Todo en un solo lugar en Pereira.
            </p>
          </RevealWrapper>
          <RevealWrapper delay={4}>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-rose">
                <WAIcon /> Agendar cita gratis
              </a>
              <a href={IG} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <IGIcon /> Ver resultados
              </a>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* ══ MARQUEE ══ */}
      <div className="py-3.5 overflow-hidden" style={{ background: "var(--rose)" }}>
        <div className="marquee-track">
          {["Limpieza Facial","·","Radiofrecuencia","·","Diseño de Cejas","·","Extensión de Pestañas","·",
            "Tratamientos Corporales","·","Peeling Químico","·","Academia","·","Insumos","·",
            "Limpieza Facial","·","Radiofrecuencia","·","Diseño de Cejas","·","Extensión de Pestañas","·",
            "Tratamientos Corporales","·","Peeling Químico","·","Academia","·","Insumos","·",
          ].map((w, i) => (
            <span key={i} className="f-sans px-6 whitespace-nowrap"
              style={{ fontSize: "0.55rem", letterSpacing: "0.28em", color: "rgba(255,255,255,0.65)" }}>{w}</span>
          ))}
        </div>
      </div>

      {/* ══ SOBRE NOSOTROS — rosa pálido ══ */}
      <section className="py-28 px-6 md:px-14" style={{ background: "var(--rose-pale)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <RevealWrapper>
            <div className="relative">
              <div className="relative h-[520px] rounded-3xl overflow-hidden"
                style={{ boxShadow: "0 30px 80px rgba(201,132,142,0.2)" }}>
                <Image
                  src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=900&q=85&auto=format&fit=crop&fm=webp"
                  alt="CorpoFacial interior Pereira"
                  fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-8 -right-6 rounded-2xl px-6 py-5"
                style={{ background: "var(--rose)", boxShadow: "0 12px 40px rgba(201,132,142,0.4)" }}>
                <p className="f-serif text-white" style={{ fontSize: "2rem", lineHeight: 1 }}>5.0★</p>
                <p className="f-sans mt-1" style={{ fontSize: "0.58rem", color: "rgba(255,255,255,0.8)", letterSpacing: "0.1em" }}>183 RESEÑAS GOOGLE</p>
              </div>
            </div>
          </RevealWrapper>

          <div>
            <RevealWrapper>
              <p className="label mb-5">Quiénes somos</p>
              <h2 className="f-serif font-normal leading-tight mb-4" style={{ fontSize: "clamp(2.4rem,4.5vw,3.8rem)", color: "var(--dark)" }}>
                Más que un spa,<br />
                <em style={{ color: "var(--rose)" }}>una experiencia</em>
              </h2>
              <div className="divider mb-8" />
            </RevealWrapper>
            <RevealWrapper delay={1}>
              <p className="f-sans leading-relaxed mb-10" style={{ fontSize: "0.82rem", color: "var(--text-body)", lineHeight: "1.9" }}>
                En CorpoFacial combinamos tratamientos estéticos de alto rendimiento con una
                academia certificada y venta de insumos profesionales. Nuestro equipo especializado
                te acompaña en cada paso de tu transformación.
              </p>
            </RevealWrapper>
            <RevealWrapper delay={2}>
              <div className="grid grid-cols-2 gap-6 mb-10">
                {[
                  { n: "5.0★",  l: "Google Maps" },
                  { n: "+183",  l: "Reseñas" },
                  { n: "3 en 1",l: "Estética · Academia · Insumos" },
                  { n: "Pereira",l: "Risaralda" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="f-serif font-semibold" style={{ fontSize: "1.7rem", color: "var(--dark)" }}>{s.n}</p>
                    <p className="f-sans" style={{ fontSize: "0.6rem", letterSpacing: "0.08em", color: "var(--text-muted)" }}>{s.l}</p>
                  </div>
                ))}
              </div>
            </RevealWrapper>
            <RevealWrapper delay={3}>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-outline-rose">
                <WAIcon /> Agendar primera cita
              </a>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* ══ TRATAMIENTOS — blanco ══ */}
      <section id="tratamientos" className="py-28 px-6 md:px-14 bg-white">
        <div className="max-w-7xl mx-auto">
          <RevealWrapper className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="label mb-4">Tratamientos</p>
                <h2 className="f-serif font-normal" style={{ fontSize: "clamp(2.2rem,4vw,3.4rem)", color: "var(--dark)" }}>
                  Resultados que<br /><em style={{ color: "var(--rose)" }}>se ven y se sienten</em>
                </h2>
              </div>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-outline-rose flex-shrink-0">
                Ver todos los servicios
              </a>
            </div>
          </RevealWrapper>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tratamientos.map((t, i) => (
              <RevealWrapper key={i} delay={([0,1,2,3,4,5][i % 4] || 0) as 0|1|2|3|4|5}>
                <div className="card-soft p-7 cursor-default">
                  <div className="w-8 h-8 rounded-full mb-4 flex items-center justify-center"
                    style={{ background: "var(--rose-pale)", border: "1px solid rgba(201,132,142,0.2)" }}>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--rose)" }} />
                  </div>
                  <h3 className="f-serif font-medium mb-2" style={{ fontSize: "1rem", color: "var(--dark)" }}>{t.n}</h3>
                  <p className="f-sans leading-relaxed" style={{ fontSize: "0.7rem", color: "var(--text-muted)", lineHeight: "1.75" }}>{t.d}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FACIAL — foto izquierda, texto derecha — oscuro ══ */}
      <section className="overflow-hidden" style={{ background: "var(--dark)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <RevealWrapper className="relative min-h-[500px] lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&q=85&auto=format&fit=crop&fm=webp"
              alt="Tratamiento facial CorpoFacial"
              fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0" style={{
              background: "linear-gradient(to right, rgba(61,26,30,0) 55%, var(--dark) 100%)"
            }} />
          </RevealWrapper>

          <div className="px-10 md:px-16 py-24 flex flex-col justify-center">
            <RevealWrapper>
              <p className="label-white mb-5">Especialidad</p>
              <h2 className="f-serif font-normal text-white leading-tight mb-4" style={{ fontSize: "clamp(2rem,4vw,3.2rem)" }}>
                Tratamientos Faciales<br /><em style={{ color: "var(--rose-light)" }}>de alta gama</em>
              </h2>
              <div className="divider-w mb-8" />
            </RevealWrapper>
            <RevealWrapper delay={1}>
              <p className="f-sans leading-relaxed mb-8" style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", lineHeight: "1.9" }}>
                Usamos tecnología de última generación y productos de marcas premium para
                garantizar resultados reales y duraderos. Cada tratamiento es personalizado
                según el tipo de piel y objetivos de cada paciente.
              </p>
              <ul className="flex flex-col gap-3.5 mb-10">
                {[
                  "Diagnóstico cutáneo personalizado",
                  "Productos con activos de alta concentración",
                  "Protocolos certificados internacionalmente",
                  "Resultados visibles desde la primera sesión",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-3.5">
                    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" stroke="rgba(201,132,142,0.4)" strokeWidth="1"/>
                      <path d="M5 8l2 2 4-4" stroke="var(--rose-light)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="f-sans" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.6)" }}>{f}</span>
                  </li>
                ))}
              </ul>
            </RevealWrapper>
            <RevealWrapper delay={2}>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-rose" style={{ alignSelf: "flex-start" }}>
                <WAIcon /> Agendar tratamiento
              </a>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* ══ ACADEMIA — rosa pálido ══ */}
      <section id="academia" className="py-28 px-6 md:px-14" style={{ background: "var(--rose-pale)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <RevealWrapper>
              <p className="label mb-5">Academia</p>
              <h2 className="f-serif font-normal leading-tight mb-4" style={{ fontSize: "clamp(2.2rem,4vw,3.4rem)", color: "var(--dark)" }}>
                Certifícate en<br /><em style={{ color: "var(--rose)" }}>belleza profesional</em>
              </h2>
              <div className="divider mb-8" />
            </RevealWrapper>
            <RevealWrapper delay={1}>
              <p className="f-sans leading-relaxed mb-8" style={{ fontSize: "0.8rem", color: "var(--text-body)", lineHeight: "1.9" }}>
                Nuestra academia ofrece cursos certificados en estética facial, corporal,
                diseño de cejas y extensión de pestañas. Aprende de profesionales con
                experiencia real y empieza tu carrera en belleza.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {[
                  { t: "Cursos Presenciales", d: "Aprendizaje práctico con modelos reales." },
                  { t: "Certificación",        d: "Certificados avalados a nivel nacional." },
                  { t: "Insumos incluidos",    d: "Materiales de primera calidad incluidos." },
                  { t: "Bolsa de trabajo",     d: "Te conectamos con clientes al finalizar." },
                ].map((c) => (
                  <div key={c.t} className="rounded-2xl p-5" style={{ background: "#fff", border: "1px solid rgba(201,132,142,0.12)" }}>
                    <p className="f-sans font-semibold mb-1" style={{ fontSize: "0.78rem", color: "var(--dark)" }}>{c.t}</p>
                    <p className="f-sans" style={{ fontSize: "0.64rem", color: "var(--text-muted)", lineHeight: "1.6" }}>{c.d}</p>
                  </div>
                ))}
              </div>
            </RevealWrapper>
            <RevealWrapper delay={2}>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <WAIcon /> Información de cursos
              </a>
            </RevealWrapper>
          </div>

          <RevealWrapper>
            <div className="relative h-[520px] rounded-3xl overflow-hidden"
              style={{ boxShadow: "0 30px 80px rgba(201,132,142,0.15)" }}>
              <Image
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=85&auto=format&fit=crop&fm=webp"
                alt="Academia CorpoFacial Pereira"
                fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw"
              />
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* ══ TESTIMONIOS ══ */}
      <section id="testimonios" className="py-28 px-6 md:px-14 bg-white">
        <div className="max-w-7xl mx-auto">
          <RevealWrapper className="mb-16 text-center">
            <p className="label mb-5">Testimonios</p>
            <h2 className="f-serif font-normal" style={{ fontSize: "clamp(2.2rem,4vw,3.4rem)", color: "var(--dark)" }}>
              Ellas ya<br /><em style={{ color: "var(--rose)" }}>lo vivieron</em>
            </h2>
          </RevealWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { q: "Me hice la limpieza facial y el tratamiento hidratante. Mi piel quedó increíble, me la tratan con mucho profesionalismo. ¡100% recomendado!", n: "Daniela V.", s: "Tratamiento Facial" },
              { q: "Tomé el curso de diseño de cejas y quedé enamorada. Las profes son excelentes, aprendo muchísimo y los materiales son de primera calidad.", n: "Stephanie R.", s: "Academia de Belleza" },
              { q: "Me hice la extensión de pestañas y quedé feliz. Duran muchísimo, el diseño es perfecto para mi ojo y el servicio es top. Volveré siempre.", n: "Camila M.", s: "Extensión de Pestañas" },
            ].map((r, i) => (
              <RevealWrapper key={i} delay={([1,2,3][i] as 1|2|3)}>
                <div className="card-soft p-8 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-6">
                    {[...Array(5)].map((_,j) => <span key={j} style={{ color: "#f59e0b", fontSize: "0.85rem" }}>★</span>)}
                  </div>
                  <p className="f-serif font-normal flex-1 mb-8 leading-relaxed" style={{ fontSize: "1.05rem", color: "var(--dark-2)", fontStyle: "italic" }}>
                    &ldquo;{r.q}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-5" style={{ borderTop: "1px solid rgba(201,132,142,0.1)" }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                      style={{ background: "var(--rose)", fontSize: "0.75rem" }}>
                      {r.n[0]}
                    </div>
                    <div>
                      <p className="f-sans font-semibold" style={{ fontSize: "0.7rem", color: "var(--dark)" }}>{r.n}</p>
                      <p className="f-sans" style={{ fontSize: "0.55rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>{r.s}</p>
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* ══ INSTAGRAM CTA ══ */}
      <section className="py-24 px-6 md:px-14" style={{ background: "var(--rose-pale)" }}>
        <RevealWrapper>
          <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden relative"
            style={{ background: "var(--dark)", minHeight: "300px" }}>
            <Image
              src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200&q=60&auto=format&fit=crop&fm=webp"
              alt="Resultados CorpoFacial"
              fill className="object-cover opacity-20" sizes="100vw"
            />
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-15"
              style={{ background: "radial-gradient(circle, var(--rose), transparent)", transform: "translate(30%, -30%)" }} />
            <div className="relative z-10 px-10 md:px-20 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
              <div>
                <p className="label-white mb-5">Síguenos</p>
                <h2 className="f-serif font-normal text-white leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
                  Antes y después<br /><em style={{ color: "var(--rose-light)" }}>de nuestros tratamientos</em>
                </h2>
                <p className="f-sans mt-4" style={{ fontSize: "0.76rem", color: "rgba(255,255,255,0.45)", maxWidth: "28rem", lineHeight: "1.85" }}>
                  Transformaciones reales publicadas todos los días. Faciales, corporales y resultados de academia.
                </p>
              </div>
              <div className="flex flex-col gap-3 flex-shrink-0">
                <a href={IG} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <IGIcon /> @corpofacial_
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-rose">
                  <WAIcon /> Agendar cita
                </a>
              </div>
            </div>
          </div>
        </RevealWrapper>
      </section>

      {/* ══ CTA FINAL ══ */}
      <section className="py-36 px-6 text-center bg-white">
        <RevealWrapper className="max-w-xl mx-auto">
          <div className="inline-block mb-10" style={{ background: "#fff", border: "1px solid rgba(201,132,142,0.15)", borderRadius: "12px", padding: "8px 16px" }}>
            <div className="relative w-44 h-14">
              <Image src="/logo.png" alt="CorpoFacial" fill className="object-contain" sizes="176px" />
            </div>
          </div>
          <p className="label mb-6">Primera cita</p>
          <h2 className="f-serif font-normal leading-tight mb-6" style={{ fontSize: "clamp(2.5rem,5.5vw,4.5rem)", color: "var(--dark)" }}>
            Tu transformación<br /><em style={{ color: "var(--rose)" }}>empieza hoy</em>
          </h2>
          <p className="f-sans leading-relaxed mx-auto mb-12" style={{ fontSize: "0.8rem", color: "var(--text-muted)", maxWidth: "26rem", lineHeight: "1.9" }}>
            Agenda tu primera valoración gratuita y descubre cuál tratamiento es ideal
            para ti. Solo en Pereira, Risaralda.
          </p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-rose"
            style={{ fontSize: "0.74rem", padding: "1.1rem 2.8rem" }}>
            <WAIcon /> Agendar por WhatsApp — Gratis
          </a>
          <p className="f-sans mt-8" style={{ fontSize: "0.5rem", letterSpacing: "0.15em", color: "var(--text-muted)", opacity: 0.5 }}>
            CORPOFACIAL · ESTÉTICA, ACADEMIA E INSUMOS · PEREIRA, COLOMBIA
          </p>
        </RevealWrapper>
      </section>

      <Footer />
    </>
  );
}
