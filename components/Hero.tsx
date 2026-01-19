import React from 'react';

interface HeroProps {
    client: string;
    date: string;
}

const Hero: React.FC<HeroProps> = ({ client, date }) => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-black text-brand-white">
            {/* Background with Bokeh effect simulation */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://picsum.photos/1920/1080?grayscale&blur=2" 
                    alt="Background" 
                    className="w-full h-full object-cover opacity-40 blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-black/80"></div>
            </div>

            <div className="relative z-10 container mx-auto px-6 text-center">
                <div className="inline-block mb-6 px-4 py-1 border border-brand-red rounded-full text-brand-red text-sm font-bold uppercase tracking-widest">
                    Relatório de Auditoria
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 leading-tight">
                    {client}
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 font-light mb-8 max-w-2xl mx-auto">
                    Transformando a excelência física em performance digital.
                </p>
                <div className="text-brand-gray/60 font-mono text-sm">
                    {date}
                </div>
            </div>
            
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-brand-red">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
            </div>
        </section>
    );
};

export default Hero;