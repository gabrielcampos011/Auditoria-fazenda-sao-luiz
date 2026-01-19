import React from 'react';
import { TrendingUpIcon, AlertIcon } from './Icons';

interface StatusSummaryProps {
    status: string;
    objective: string;
}

const StatusSummary: React.FC<StatusSummaryProps> = ({ status, objective }) => {
    return (
        <section className="py-20 bg-brand-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Status Box */}
                    <div className="bg-brand-gray p-10 rounded-2xl border-l-8 border-brand-red shadow-lg">
                        <div className="flex items-center mb-6">
                            <div className="bg-brand-red p-3 rounded-full text-white mr-4">
                                <AlertIcon className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-bold uppercase text-brand-black">Status Atual</h2>
                        </div>
                        <p className="text-lg text-gray-700 leading-relaxed font-light">
                            {status}
                        </p>
                    </div>

                    {/* Objective Box */}
                    <div className="bg-brand-black p-10 rounded-2xl text-brand-white shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div className="relative z-10">
                            <div className="flex items-center mb-6">
                                <div className="bg-brand-white/10 p-3 rounded-full text-brand-red mr-4">
                                    <TrendingUpIcon className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold uppercase">Objetivo Estratégico</h2>
                            </div>
                            <p className="text-lg text-gray-300 leading-relaxed font-light">
                                {objective}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatusSummary;