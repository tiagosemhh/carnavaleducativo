
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 text-center">
        
        {/* Headline */}
        <div className="z-10 relative">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest text-pink-600 uppercase bg-pink-50 rounded-full">
              Material Digital em PDF
            </span>
            <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-50 rounded-full border border-sky-100">
              100% Alinhado à BNCC
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-8">
            Planejamento de Carnaval pronto para <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">Escolas</span>
          </h1>
        </div>

        {/* Imagem do Produto Principal */}
        <div className="relative z-10 mb-10 max-w-2xl mx-auto hero-image-shadow transition-transform hover:scale-[1.02] duration-500">
          <img 
            src="https://i.imgur.com/kEcoMkt.png" 
            alt="Carnaval na Escola Mockup" 
            className="rounded-3xl w-full h-auto border-4 border-white shadow-sm"
          />
        </div>

        {/* Sub Headline */}
        <div className="z-10 relative">
          <p className="text-lg md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto font-medium">
            Chega de improviso! Tenha em mãos atividades, dinâmicas e moldes com <span className="text-sky-600 font-bold underline decoration-sky-200">justificativa BNCC</span> para crianças de 3 a 12 anos. Tudo pronto para imprimir.
          </p>
          
          <div className="mt-12 flex flex-col items-center gap-6">
            <a 
              href="#ofertas" 
              className="btn-carnaval w-full sm:w-auto px-16 py-6 text-white font-bold rounded-2xl shadow-xl text-xl uppercase tracking-wider block"
            >
              Quero acessar o material agora
            </a>
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-500 font-bold uppercase tracking-tighter">
                <svg className="w-6 h-6 text-green-500 inline" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                </svg>
                Acesso imediato após o pagamento
              </div>
              <p className="text-[10px] text-sky-500 font-bold uppercase tracking-[0.1em]">Todos os recursos incluem códigos e competências BNCC</p>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Hero;
