import React from 'react';
import { Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-12 px-6 border-t border-slate-800">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-slate-100 mb-2">Valdemir Junior</h3>
          <p className="text-slate-400 mb-4 text-sm">Full Stack & iOS Developer | QA Manager</p>
          <div className="flex items-center justify-center md:justify-start gap-4 text-slate-400">
            <a href="tel:7543669922" className="hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm">
              <Phone size={16} /> (754) 366-9922
            </a>
            <a href="mailto:Infojr.83@gmail.com" className="hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm">
              <Mail size={16} /> Infojr.83@gmail.com
            </a>
          </div>
        </div>

        <div className="text-center md:text-right">
          <h4 className="text-slate-100 font-semibold mb-2">When I'm not coding...</h4>
          <p className="text-slate-400 text-sm flex items-center justify-center md:justify-end gap-2">
            You can find me gardening, playing drums, and making music. <Heart size={14} className="text-emerald-500" />
          </p>
          <p className="text-slate-600 text-xs mt-6">
            © {new Date().getFullYear()} Valdemir Junior.
          </p>
        </div>

      </div>
    </footer>
  );
}
