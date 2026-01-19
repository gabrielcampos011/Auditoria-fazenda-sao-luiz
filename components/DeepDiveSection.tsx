import React from 'react';
import { EVIDENCE_IMAGES } from '../types';
import { SearchIcon, SpeedIcon, MenuIcon, AlertIcon } from './Icons';

const DeepDiveSection: React.FC = () => {
    return (
        <div className="bg-brand-gray">
            {/* Problem 2: SEO (Invisibilidade) */}
            <section className="py-24 border-b border-gray-200">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-center mb-6 text-brand-red">
                            <SearchIcon className="w-8 h-8 mr-3" />
                            <h3 className="text-xl font-bold uppercase tracking-widest">Problema Crítico #1</h3>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-black mb-8 leading-tight">
                            O Site é Invisível para o Google
                        </h2>
                        
                        <div className="grid md:grid-cols-2 gap-10">
                            <div className="bg-brand-white p-8 rounded-xl shadow-sm">
                                <h4 className="font-bold text-xl mb-4 border-b-2 border-brand-red inline-block pb-1">O que falta</h4>
                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    O site não tem um "Mapa" (Sitemap) para o Google, o que dificulta que ele seja encontrado em buscas orgânicas. Além disso, não possui etiquetas técnicas (Schema) que dizem ao Google: "Eu sou um Hotel e este é o meu preço".
                                </p>
                            </div>
                            <div className="bg-brand-white p-8 rounded-xl shadow-sm border border-red-100">
                                <h4 className="font-bold text-xl mb-4 text-brand-red">Consequência</h4>
                                <p className="text-gray-600 leading-relaxed">
                                    Quando alguém busca pela Fazenda, os sites de reserva (OTAs) aparecem primeiro e com mais destaque (estrelas, fotos, preços), <span className="font-bold text-brand-black">"roubando" o clique</span> que deveria ser do site oficial.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Problem 3: Performance (Lentidão) - Includes Images */}
            <section className="py-24 bg-brand-black text-brand-white relative overflow-hidden">
                {/* Decorative blob */}
                <div className="absolute -left-20 top-40 w-96 h-96 bg-brand-red blur-[100px] opacity-20 pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                     <div className="max-w-6xl mx-auto">
                        <div className="flex items-center mb-6 text-brand-red">
                            <SpeedIcon className="w-8 h-8 mr-3" />
                            <h3 className="text-xl font-bold uppercase tracking-widest">Problema Crítico #2</h3>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-12 leading-tight">
                            Lentidão e "Saltos" na Tela
                        </h2>

                        <div className="grid lg:grid-cols-3 gap-8 mb-12">
                            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                                <h4 className="font-bold text-xl mb-3 text-brand-red">O que acontece</h4>
                                <p className="text-gray-300">
                                    O site carrega muitos arquivos antigos e pesados de uma vez. Em conexões 3G/4G, o site pode demorar mais de <span className="text-white font-bold">6 segundos</span> para aparecer.
                                </p>
                            </div>
                             <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 lg:col-span-2">
                                <h4 className="font-bold text-xl mb-3 text-brand-red">O "Pulo" do conteúdo (CLS)</h4>
                                <p className="text-gray-300">
                                    Sabe quando você vai clicar em um botão e a página mexe sozinha porque uma imagem carregou depois? Isso irrita o usuário e é severamente penalizado pelo Google.
                                </p>
                            </div>
                        </div>

                        {/* Evidence Gallery */}
                        <h4 className="text-center font-bold text-lg mb-8 uppercase tracking-widest text-brand-gray/50">Evidências Técnicas</h4>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="group relative rounded-lg overflow-hidden border-2 border-transparent hover:border-brand-red transition-all duration-300">
                                <img src={EVIDENCE_IMAGES.desktop} alt="PageSpeed Desktop" className="w-full h-auto object-cover opacity-90 group-hover:opacity-100" />
                                <div className="absolute bottom-0 left-0 w-full bg-brand-red/90 p-2 text-center text-sm font-bold">Desktop Score</div>
                            </div>
                            <div className="group relative rounded-lg overflow-hidden border-2 border-transparent hover:border-brand-red transition-all duration-300">
                                <img src={EVIDENCE_IMAGES.mobile} alt="PageSpeed Mobile" className="w-full h-auto object-cover opacity-90 group-hover:opacity-100" />
                                <div className="absolute bottom-0 left-0 w-full bg-brand-red/90 p-2 text-center text-sm font-bold">Mobile Score</div>
                            </div>
                            <div className="group relative rounded-lg overflow-hidden border-2 border-transparent hover:border-brand-red transition-all duration-300">
                                <img src={EVIDENCE_IMAGES.gtmetrix} alt="GTMetrix Analysis" className="w-full h-auto object-cover opacity-90 group-hover:opacity-100" />
                                <div className="absolute bottom-0 left-0 w-full bg-brand-red/90 p-2 text-center text-sm font-bold">GTMetrix</div>
                            </div>
                        </div>
                     </div>
                </div>
            </section>

             {/* Problem 4: UX (Excesso de Informação) */}
             <section className="py-24 bg-brand-white">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-center mb-6 text-brand-red">
                            <MenuIcon className="w-8 h-8 mr-3" />
                            <h3 className="text-xl font-bold uppercase tracking-widest">Problema Crítico #3</h3>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-black mb-8 leading-tight">
                            Excesso de Informação (Confusão Visual)
                        </h2>
                        
                        <div className="bg-brand-gray p-8 rounded-2xl">
                            <div>
                                <h4 className="font-bold text-2xl mb-4 text-brand-black">Lei de Hick</h4>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    O menu tem 11 opções diferentes. É muita escolha para o visitante. Quanto mais opções, mais tempo o usuário leva para decidir — ou desiste.
                                </p>
                                <div className="flex items-start bg-red-50 p-4 rounded-lg border border-red-100">
                                    <AlertIcon className="w-6 h-6 text-brand-red mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <h5 className="font-bold text-brand-red">O Risco Real</h5>
                                        <p className="text-sm text-gray-700 mt-1">
                                            Quem quer reservar um quarto acaba caindo na página do "Museu" ou da "Loja de Café" e se perde no processo. O foco principal (venda de diárias) acaba diluído.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DeepDiveSection;