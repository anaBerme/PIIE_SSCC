import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contacto" className="bg-sscc-blue py-24 px-6 text-white text-center relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <h3 className="text-4xl font-extrabold mb-6 italic uppercase tracking-tighter">#micoleSSCC</h3>
        <p className="text-slate-300 mb-12 max-w-xl mx-auto leading-relaxed">
          Educación, Tecnología y Solidaridad en el corazón de Torrelavega. <br/>
          Proyecto PIIE "Convive y ComunicaTIC" (2023-2026).
        </p>
        <div className="flex justify-center gap-8 mb-16">
          <a href="#" className="text-2xl hover:text-sscc-gold transition-all"><Instagram /></a>
          <a href="#" className="text-2xl hover:text-sscc-gold transition-all"><Facebook /></a>
          <a href="#" className="text-2xl hover:text-sscc-gold transition-all"><Twitter /></a>
        </div>
        <div className="pt-8 border-t border-white/10 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          © Colegio Sagrados Corazones Torrelavega | Proyecto Integrado de Innovación Educativa
        </div>
      </div>
    </footer>
  );
}
