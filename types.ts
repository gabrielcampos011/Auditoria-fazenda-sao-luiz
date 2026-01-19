export interface Slide {
    titulo: string;
    pontos_chave?: string[];
    diagnostico?: string;
    detalhes_tecnicos?: string[];
    solucao?: string;
    fases?: { fase: string; foco: string }[];
    mensagem?: string;
}

export interface AuditData {
    apresentacao_auditoria: {
        cliente: string;
        objetivo: string;
        data_auditoria: string;
        status_atual: string;
        slides: Slide[];
    };
}

export const EVIDENCE_IMAGES = {
    desktop: "https://www.goegrow.com.br/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-19-at-09.19.59.jpeg",
    mobile: "https://www.goegrow.com.br/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-19-at-09.19.44.jpeg",
    gtmetrix: "https://www.goegrow.com.br/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-19-at-09.28.43.jpeg"
};