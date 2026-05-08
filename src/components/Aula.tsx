export default function Aula() {
  return (
    <section id="aula" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-white rounded-[60px] p-12 lg:p-20 shadow-2xl border border-slate-100 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-sscc-blue blur-[80px] opacity-10 rounded-full -bottom-20 -left-20 z-0"></div>
        <div className="lg:w-1/2 relative z-10">
          <h2 className="text-4xl font-extrabold text-sscc-blue mb-8">El Aula que Transforma</h2>
          <p className="text-slate-600 mb-8 leading-relaxed text-lg">
            No es solo un espacio físico, es una transformación metodológica donde el alumno es el protagonista. Dividimos nuestra aula en zonas de aprendizaje dinámicas.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-4 text-sscc-blue font-bold">
              <span className="w-8 h-8 bg-sscc-blue text-white rounded-full flex items-center justify-center text-xs">1</span>
              Zona CREA: Diseño y prototipado.
            </li>
            <li className="flex items-center gap-4 text-sscc-blue font-bold">
              <span className="w-8 h-8 bg-sscc-blue text-white rounded-full flex items-center justify-center text-xs">2</span>
              Zona PRESENTA: Oratoria y podcasting.
            </li>
            <li className="flex items-center gap-4 text-sscc-blue font-bold">
              <span className="w-8 h-8 bg-sscc-blue text-white rounded-full flex items-center justify-center text-xs">3</span>
              Zona EXPLORA: Investigación y STEAM.
            </li>
          </ul>
        </div>
        <div className="lg:w-1/2 relative z-10 grid grid-cols-1 gap-4">
          <div className="p-8 bg-slate-50 rounded-3xl border-l-8 border-sscc-gold shadow-sm">
            <h4 className="font-bold text-sscc-blue uppercase text-sm mb-3">Evaluación P2P</h4>
            <p className="text-sm text-slate-500 leading-relaxed">El alumnado evalúa los proyectos de sus compañeros de otras etapas, fomentando el feedback formativo interetapas.</p>
          </div>
          <div className="p-8 bg-slate-50 rounded-3xl border-l-8 border-sscc-blue shadow-sm">
            <h4 className="font-bold text-sscc-blue uppercase text-sm mb-3">Aprendizaje Servicio</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Proyectos que impactan directamente en la comunidad, vinculando tecnología y compromiso social.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
