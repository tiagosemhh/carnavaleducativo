
import React, { useState } from 'react';

const Features: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    "https://i.imgur.com/4ZtwxAQ.png",
    "https://i.imgur.com/CJ2xQnu.png",
    "https://i.imgur.com/4ZtwxAQ.png"
  ];

  const changeSlide = (direction: number) => {
    setCurrentSlide((prev) => (prev + direction + slides.length) % slides.length);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 italic uppercase tracking-tight">O QUE VOCÊ VAI RECEBER</h2>
          <p className="text-gray-500 mt-2 font-medium">Material completo com objetivos de aprendizagem detalhados</p>
          <div className="w-16 h-1.5 bg-pink-500 mx-auto mt-3 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Item 1: Atividades BNCC */}
          <div className="feature-card p-8 text-center border-t-4 border-t-sky-400">
            <div className="absolute top-4 right-4">
              <span className="bncc-badge">BNCC</span>
            </div>
            <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.247 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3 uppercase tracking-tight">Atividades BNCC</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">Exercícios com códigos de competência para facilitar seu diário de classe.</p>
            <div className="mt-auto">
              <img src="https://i.imgur.com/oKA1Yq0.png" alt="Amostra Atividade BNCC" className="sample-img shadow-md hover:scale-105 transition-transform duration-300" />
            </div>
          </div>

          {/* Item 2: Planejamento */}
          <div className="feature-card p-8 text-center border-t-4 border-t-sky-400">
            <div className="absolute top-4 right-4">
              <span className="bncc-badge">BNCC</span>
            </div>
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3 uppercase tracking-tight">Planejamento</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Campos de experiência e objetivos de aprendizagem já descritos.</p>
          </div>

          {/* Item 3: 200 Dinâmicas */}
          <div className="feature-card p-8 text-center border-t-4 border-t-sky-400">
            <div className="absolute top-4 right-4">
              <span className="bncc-badge">BNCC</span>
            </div>
            <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3 uppercase tracking-tight">200 Dinâmicas</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">Brincadeiras justificadas por habilidades motoras e socioemocionais.</p>
            <div className="mt-auto">
              <img src="https://i.imgur.com/zpO7VTF.png" alt="Amostra Dinâmica" className="sample-img shadow-md hover:scale-105 transition-transform duration-300" />
            </div>
          </div>

          {/* Item 4: Máscaras e Artes com Carrossel Interativo */}
          <div className="feature-card p-8 text-center border-t-4 border-t-sky-400">
            <div className="absolute top-4 right-4">
              <span className="bncc-badge">BNCC</span>
            </div>
            <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3 uppercase tracking-tight">Máscaras e Artes</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">Trabalha a expressão artística e cultural (Habilidades de Artes).</p>
            
            <div className="mt-auto relative w-full group">
              <div className="overflow-hidden rounded-xl">
                <img 
                  src={slides[currentSlide]} 
                  alt={`Amostra Artes ${currentSlide + 1}`} 
                  className="sample-img shadow-md transition-opacity duration-500" 
                />
              </div>

              {/* Botões do Carrossel */}
              <div className="flex justify-center gap-4 mt-4">
                <button 
                  onClick={() => changeSlide(-1)} 
                  className="w-8 h-8 bg-gray-100 hover:bg-pink-500 hover:text-white transition-colors rounded-full flex items-center justify-center text-gray-400 font-bold shadow-sm"
                >
                  &lt;
                </button>
                <button 
                  onClick={() => changeSlide(1)} 
                  className="w-8 h-8 bg-gray-100 hover:bg-pink-500 hover:text-white transition-colors rounded-full flex items-center justify-center text-gray-400 font-bold shadow-sm"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
