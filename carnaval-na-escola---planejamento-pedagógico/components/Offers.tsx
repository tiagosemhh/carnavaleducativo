
import React from 'react';

const Offers: React.FC = () => {
  return (
    <section id="ofertas" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 italic uppercase tracking-tighter text-center">Escolha sua oferta</h2>
          <div className="w-24 h-2 bg-pink-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {/* Oferta Essencial */}
          <div className="bg-white border-2 border-gray-100 p-10 rounded-[3rem] flex flex-col shadow-sm">
            <h3 className="text-xl font-bold mb-2 uppercase tracking-widest text-gray-400">Oferta Essencial</h3>
            <p className="text-gray-500 text-sm mb-6 font-medium italic">Início rápido para sua turma.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-gray-900 tracking-tighter">R$ 8,99</span>
            </div>
            <ul className="text-sm space-y-4 mb-10 flex-grow text-gray-600 font-bold">
              <li className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span> 200 Dinâmicas com Justificativa
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span> Apostila de Colorir (Artes)
              </li>
            </ul>
            <button className="btn-carnaval w-full py-5 text-white font-bold rounded-2xl shadow-lg uppercase tracking-widest text-sm text-center">
              Comprar agora
            </button>
          </div>

          {/* Oferta Completa */}
          <div className="bg-white border-4 border-pink-500 p-10 rounded-[3rem] flex flex-col relative shadow-2xl md:scale-105">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-xs font-black px-6 py-2 rounded-full uppercase shadow-lg tracking-widest z-10 whitespace-nowrap">
              Recomendado
            </div>
            <h3 className="text-xl font-bold mb-2 uppercase tracking-widest text-pink-500">Oferta Completa</h3>
            <p className="text-gray-500 text-sm mb-6 font-medium italic">O kit definitivo para a escola toda.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-gray-900 tracking-tighter">R$ 18,90</span>
            </div>
            <ul className="text-sm space-y-4 mb-10 flex-grow text-gray-800 font-black">
              <li className="flex items-center gap-2 uppercase tracking-tighter">
                <span className="text-sky-500 font-black">✓</span> Atividades c/ Códigos BNCC
              </li>
              <li className="flex items-center gap-2 uppercase tracking-tighter">
                <span className="text-sky-500 font-black">✓</span> Plano de Aula Detalhado
              </li>
              <li className="flex items-center gap-2 uppercase tracking-tighter">
                <span className="text-sky-500 font-black">✓</span> 200 Dinâmicas Pedagógicas
              </li>
              <li className="flex items-center gap-2 uppercase tracking-tighter">
                <span className="text-sky-500 font-black">✓</span> 100 Moldes e Máscaras
              </li>
              <li className="flex items-center gap-2 uppercase tracking-tighter">
                <span className="text-sky-500 font-black">✓</span> Apostila Completa
              </li>
            </ul>
            <button className="btn-carnaval w-full py-6 text-white font-black rounded-2xl shadow-xl uppercase tracking-widest text-lg text-center">
              Quero o Kit Completo
            </button>
            <p className="mt-4 text-[9px] text-center text-gray-400 font-bold uppercase tracking-wider">Todos os itens acompanham justificativa pedagógica</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;
