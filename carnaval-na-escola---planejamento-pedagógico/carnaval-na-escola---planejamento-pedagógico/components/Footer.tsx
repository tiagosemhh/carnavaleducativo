
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6 text-center text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
        <p>&copy; {new Date().getFullYear()} Planejamento Escolar Digital. Direitos reservados.</p>
        <p className="mt-2 text-sky-300">Material em total conformidade com a Base Nacional Comum Curricular</p>
      </div>
    </footer>
  );
};

export default Footer;
