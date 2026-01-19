import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-black text-white py-12 text-center border-t border-gray-900">
            <div className="container mx-auto px-6">
                <p className="text-brand-gray/50 text-sm">
                    Auditoria Digital confidencial preparada para Fazenda São Luiz da Boa Sorte.
                </p>
                <div className="mt-4">
                    <button className="bg-brand-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-red-900/50">
                        Aprovar Plano de Ação
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;