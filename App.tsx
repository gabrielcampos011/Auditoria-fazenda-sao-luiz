import React from 'react';
import Hero from './components/Hero';
import StatusSummary from './components/StatusSummary';
import DeepDiveSection from './components/DeepDiveSection';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';
import { AuditData } from './types';

// Hardcoded data based on the provided JSON
const auditData: AuditData = {
  "apresentacao_auditoria": {
    "cliente": "Fazenda São Luiz da Boa Sorte",
    "objetivo": "Transformar o site oficial no principal canal de vendas diretas, reduzindo dependência de OTAs (Booking, Expedia).",
    "data_auditoria": "19 de Janeiro de 2026",
    "status_atual": "Dissonância entre a excelência física (Nota 9.0) e a experiência digital (tecnologia obsoleta).",
    "slides": [
      {
        "titulo": "Visão Geral e Mercado",
        "pontos_chave": [
            "O site atual funciona como um obstáculo, não como um facilitador.",
            "Dependência excessiva de intermediários (Booking/Agoda) gera perda de margem de lucro.",
            "Usuários buscam no Google, mas acabam reservando em terceiros pela facilidade tecnológica."
        ]
      },
      // Note: Detail slides are handled by specific components in DeepDiveSection
      {
        "titulo": "Cronograma de Melhorias (Roadmap)",
        "fases": [
          {
            "fase": "1. Fundação",
            "foco": "Corrigir SEO e Sitemap para o Google voltar a indexar o site corretamente."
          },
          {
            "fase": "2. Performance",
            "foco": "Otimizar fotos e código para atingir nota verde no Google PageSpeed."
          },
          {
            "fase": "3. Conversão",
            "foco": "Redesenhar o fluxo de reserva e focar em transformar cliques em hóspedes."
          }
        ]
      },
      {
        "titulo": "Conclusão Estratégica",
        "mensagem": "A atualização não é apenas estética, é uma decisão financeira para recuperar o controle das vendas e aumentar o lucro líquido da Fazenda."
      }
    ]
  }
};

const App: React.FC = () => {
    const { cliente, data_auditoria, status_atual, objetivo, slides } = auditData.apresentacao_auditoria;
    
    // Extract phases for roadmap
    const roadmapSlide = slides.find(s => s.titulo.includes("Cronograma"));

    return (
        <main className="min-h-screen font-sans selection:bg-brand-red selection:text-white">
            <Hero client={cliente} date={data_auditoria} />
            
            <StatusSummary 
                status={status_atual}
                objective={objetivo}
            />

            {/* Core Audit Analysis - Focus Areas */}
            <DeepDiveSection />

            {/* Strategic Roadmap */}
            <Roadmap phases={roadmapSlide?.fases} />

            {/* Conclusion Section */}
            <section className="py-24 bg-white container mx-auto px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-brand-black mb-6">Conclusão Estratégica</h2>
                    <p className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed">
                        "A atualização não é apenas estética, é uma <span className="font-bold text-brand-red">decisão financeira</span> para recuperar o controle das vendas e aumentar o lucro líquido da Fazenda."
                    </p>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default App;