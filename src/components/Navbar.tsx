import { GraduationCap } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="bg-sscc-blue p-2 rounded-lg text-white">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="border-l border-slate-200 pl-4">
            <span className="block text-sm font-extrabold text-sscc-blue leading-none uppercase">Sagrados Corazones</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Torrelavega</span>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-6 font-bold text-xs text-slate-600 uppercase tracking-widest">
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#piie" className="nav-link">El Proyecto</a>
          <a href="#etwinning" className="nav-link">eTwinning</a>
          <a href="#aula" className="nav-link">Aula Futuro</a>
          <a href="#contacto" className="bg-sscc-blue text-white px-5 py-2 rounded-full hover:bg-sscc-gold hover:text-sscc-blue transition-all">Contacto</a>
        </div>
      </div>
    </nav>
  );
}
