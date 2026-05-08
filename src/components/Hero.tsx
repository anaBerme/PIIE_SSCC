import logosscc from '../assets/logosscc.png';

export default function Hero() {
  return (
    <section id="inicio" className="pt-48 pb-32 px-6 bg-gradient-to-br from-sscc-blue to-sscc-dark relative overflow-hidden text-slate-900">
      <div className="absolute w-[500px] h-[500px] bg-sscc-gold blur-[80px] opacity-10 rounded-full -top-20 -right-20 z-0"></div>
      <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="mb-6 inline-flex items-center gap-2">
              <span className="h-[1px] w-12 bg-sscc-gold"></span>
              <span className="text-xs font-bold text-sscc-gold uppercase tracking-[0.3em]">PIIE 2023-2026</span>
            </div>
            <h1 className="text-[60px] lg:text-[100px] font-extrabold mb-8 leading-[0.85] text-white">
              CONVIVE<br/><span className="text-sscc-blue italic">COMUNICA</span>
              <span className="text-sscc-gold">TIC</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mb-10 leading-relaxed mx-auto lg:mx-0">
              Transformando el aprendizaje a través de la competencia digital, la oratoria y la convivencia inclusiva en los Sagrados Corazones de Torrelavega.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a href="#piie" className="bg-sscc-gold text-sscc-blue px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg shadow-sscc-gold/20">Descubrir proyecto</a>
              <a href="#aula" className="bg-white/10 text-white border border-white/20 px-10 py-4 rounded-xl font-bold hover:bg-white/20 transition-all">Aula del Futuro</a>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <img src={logosscc} alt="Logo Sagrados Corazones" className="max-w-xs lg:max-w-md w-full h-auto drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
