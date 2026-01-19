import React from 'react';
import { Slide } from '../types';

interface RoadmapProps {
    phases: Slide['fases'];
}

const Roadmap: React.FC<RoadmapProps> = ({ phases }) => {
    if (!phases) return null;

    return (
        <section className="py-24 bg-brand-gray relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-brand-black mb-4 uppercase">Cronograma de Melhorias</h2>
                    <div className="w-24 h-2 bg-brand-red mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {phases.map((phase, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 relative group border-t-4 border-transparent hover:border-brand-red">
                            <div className="absolute -top-5 left-8 bg-brand-black text-white w-10 h-10 flex items-center justify-center rounded-full text-lg font-bold group-hover:bg-brand-red transition-colors">
                                {index + 1}
                            </div>
                            <h3 className="text-xl font-bold text-brand-black mt-4 mb-4">{phase.fase}</h3>
                            <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                {phase.foco}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Roadmap;