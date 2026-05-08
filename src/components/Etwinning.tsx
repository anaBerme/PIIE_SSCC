import { ShieldCheck, Leaf, Brain, Bot } from 'lucide-react';

export default function Etwinning() {
  return (
    <section id="etwinning" className="py-24 px-6 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <span className="text-sscc-gold font-bold tracking-widest uppercase text-xs mb-4 block">Dimensión Europea</span>
            <h2 className="text-5xl font-extrabold mb-8 leading-tight">Proyectos <br/>eTwinning</h2>
            <div className="space-y-8">
              <div className="border-l-4 border-sscc-gold pl-6 py-2">
                <h4 className="text-xl font-bold text-white mb-2 underline decoration-sscc-gold/50">Digital Citizenship (24-25)</h4>
                <p className="text-slate-400 text-sm italic">"Conscious Steps in the Digital World". Fomentando el uso ético, la ciberseguridad y la prevención del ciberacoso.</p>
              </div>
              <div className="border-l-4 border-sscc-blue pl-6 py-2">
                <h4 className="text-xl font-bold text-white mb-2 underline decoration-sscc-blue/50">Nature & Culture Ecology (25-26)</h4>
                <p className="text-slate-400 text-sm italic">Explorando la relación entre el medio ambiente y la cultura a través de herramientas STEAM e IA.</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-8 rounded-3xl text-center border border-white/10">
              <ShieldCheck className="w-10 h-10 text-sscc-gold mx-auto mb-4"/>
              <h5 className="text-xs font-bold uppercase tracking-widest">e-Safety</h5>
            </div>
            <div className="bg-white/5 p-8 rounded-3xl text-center border border-white/10">
              <Leaf className="w-10 h-10 text-green-400 mx-auto mb-4"/>
              <h5 className="text-xs font-bold uppercase tracking-widest">Sostenibilidad</h5>
            </div>
            <div className="bg-white/5 p-8 rounded-3xl text-center border border-white/10">
              <Brain className="w-10 h-10 text-blue-400 mx-auto mb-4"/>
              <h5 className="text-xs font-bold uppercase tracking-widest">IA en el Aula</h5>
            </div>
            <div className="bg-white/5 p-8 rounded-3xl text-center border border-white/10">
              <Bot className="w-10 h-10 text-purple-400 mx-auto mb-4"/>
              <h5 className="text-xs font-bold uppercase tracking-widest">Robótica</h5>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
