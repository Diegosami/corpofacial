import Image from "next/image";

const WA = `https://wa.me/573234288406?text=${encodeURIComponent("Hola CorpoFacial, quiero agendar una cita")}`;

export default function Footer() {
  return (
    <footer style={{ background: "#3d1a1e", borderTop: "1px solid rgba(201,132,142,0.15)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-14 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="inline-block mb-5" style={{ background: "#fff", borderRadius: "10px", padding: "6px 12px" }}>
            <div className="relative w-36 h-12">
              <Image src="/logo.png" alt="CorpoFacial" fill className="object-contain" sizes="144px" />
            </div>
          </div>
          <p className="f-sans leading-relaxed" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", lineHeight: "1.85", maxWidth: "20rem" }}>
            Centro de estética, academia e insumos en Pereira. Belleza y bienestar con los más altos estándares.
          </p>
        </div>

        <div>
          <p className="f-sans font-semibold mb-6" style={{ fontSize: "0.55rem", letterSpacing: "0.3em", color: "rgba(255,255,255,0.3)" }}>SERVICIOS</p>
          <div className="flex flex-col gap-3">
            {["Tratamientos Faciales","Tratamientos Corporales","Diseño de Cejas","Extensión de Pestañas","Academia de Belleza","Insumos"].map((s) => (
              <span key={s} className="f-sans" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.35)" }}>{s}</span>
            ))}
          </div>
        </div>

        <div>
          <p className="f-sans font-semibold mb-6" style={{ fontSize: "0.55rem", letterSpacing: "0.3em", color: "rgba(255,255,255,0.3)" }}>CONTACTO</p>
          <div className="flex flex-col gap-3 mb-8">
            <p className="f-sans" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.35)" }}>Pereira, Risaralda, Colombia</p>
            <p className="f-sans" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.35)" }}>+57 323 428 8406</p>
            <p className="f-sans" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.35)" }}>Citas por WhatsApp</p>
          </div>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="btn btn-outline inline-flex" style={{ fontSize: "0.62rem", padding: "0.7rem 1.4rem" }}>
            Agendar por WhatsApp
          </a>
        </div>
      </div>

      <div className="mx-6 md:mx-14 py-6 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <p className="f-sans" style={{ fontSize: "0.52rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.2)" }}>
          © 2025 · CORPOFACIAL ESTÉTICA, ACADEMIA E INSUMOS · PEREIRA, COLOMBIA
        </p>
      </div>
    </footer>
  );
}
