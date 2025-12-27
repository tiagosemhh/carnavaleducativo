
import React from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const faqData: FAQItem[] = [
    {
      question: "O material é digital ou físico?",
      answer: "O material é estritamente digital, entregue em formato PDF de alta resolução. Esta modalidade permite o acesso imediato e a flexibilidade de impressão conforme a necessidade da instituição de ensino."
    },
    {
      question: "O conteúdo possui alinhamento com a BNCC?",
      answer: "Sim. O planejamento integral está em estrita conformidade com a Base Nacional Comum Curricular (BNCC), apresentando os códigos de competências, campos de experiência e objetivos de aprendizagem detalhados para Educação Infantil e Fundamental I."
    },
    {
      question: "Como é feito o acesso ao material após a compra?",
      answer: "Após a confirmação da transação, o sistema encaminha automaticamente os links para download ao e-mail cadastrado. O acesso é imediato, seguro e permite o armazenamento definitivo no acervo da escola."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 italic uppercase tracking-tight">Perguntas Frequentes</h2>
          <p className="text-gray-500 mt-2 font-medium">Principais esclarecimentos sobre o material pedagógico</p>
          <div className="w-16 h-1.5 bg-sky-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <details className="group">
                <summary className="flex items-center justify-between p-6 cursor-pointer bg-white hover:bg-gray-50 transition-colors list-none">
                  <span className="text-sm md:text-base font-bold text-gray-800 uppercase tracking-tight">
                    {item.question}
                  </span>
                  <span className="ml-4 transition-transform group-open:rotate-180 text-sky-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 pt-0 bg-white">
                  <p className="text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-4">
                    {item.answer}
                  </p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
