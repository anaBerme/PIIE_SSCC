import { Users, MessageSquare, CodeXml } from 'lucide-react';

export default function Pillars() {
  return (
    <section id="piie" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-extrabold text-sscc-blue mb-4 uppercase">Ejes del Proyecto Integrado</h2>
        <div className="w-24 h-1.5 bg-sscc-gold mx-auto"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="glass-card p-10 rounded-[40px] hover:translate-y-[-10px] transition-all border-b-8 border-sscc-blue shadow-xl">
          <div className="w-16 h-16 bg-blue-50 text-sscc-blue rounded-2xl flex items-center justify-center text-3xl mb-8"><Users className="w-8 h-8"/></div>
          <h3 className="text-2xl font-bold mb-4">Co-Docencia</h3>
          <p className="text-slate-500 leading-relaxed">Dos docentes en el aula para una atención personalizada y una inclusión real, potenciando el aprendizaje colaborativo.</p>
        </div>
        <div className="glass-card p-10 rounded-[40px] hover:translate-y-[-10px] transition-all border-b-8 border-sscc-gold shadow-xl">
          <div className="w-16 h-16 bg-yellow-50 text-sscc-gold rounded-2xl flex items-center justify-center text-3xl mb-8"><MessageSquare className="w-8 h-8"/></div>
          <h3 className="text-2xl font-bold mb-4">Comunicación</h3>
          <p className="text-slate-500 leading-relaxed">Fomento de la oratoria, el podcasting y las competencias lingüísticas como base de la convivencia escolar.</p>
        </div>
        <div className="glass-card p-10 rounded-[40px] hover:translate-y-[-10px] transition-all border-b-8 border-sscc-red shadow-xl">
          <div className="w-16 h-16 bg-red-50 text-sscc-red rounded-2xl flex items-center justify-center text-3xl mb-8"><CodeXml className="w-8 h-8"/></div>
          <h3 className="text-2xl font-bold mb-4">STEAM & TIC</h3>
          <p className="text-slate-500 leading-relaxed">Integración de robótica, IA ética y herramientas digitales para resolver retos reales de la sociedad.</p>
        </div>
      </div>
    </section>
  );
}
