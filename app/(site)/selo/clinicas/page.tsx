import type { Metadata } from "next";
import { whatsapp } from "@/content/site";
import { ESTER, SeloEquipe, SeloFim, SeloOQueE } from "@/components/Selo";

// Selo TreinaVISA para clínicas e consultórios: link próprio, separado da ILPI (Ester, 03/12/2026).
// Critérios ainda não definidos: não inventar critério aqui.

export const metadata: Metadata = {
    title: "Selo TreinaVISA para clínicas e consultórios",
    description:
        "Os critérios do Selo TreinaVISA para clínicas e consultórios estão em preparação. A auditoria sanitária anual já pode começar no seu serviço.",
    alternates: { canonical: "/selo/clinicas" },
};

const ZAP_CLINICA = whatsapp("Olá! Vim pela página do Selo TreinaVISA e quero saber da auditoria anual para clínica ou consultório.");
const ZAP_FIM = whatsapp("Olá! Vim pela página do Selo TreinaVISA de clínicas e quero conhecer a auditoria sanitária anual.");

export default function SeloClinicas() {
    return (
        <>
            <section className="selo-topo">
                <div className="wrap selo-topo-in">
                    <div className="selo-topo-texto">
                        <span className="kicker">Selo TreinaVISA · Clínicas e consultórios</span>
                        <h1>Critérios <em>em preparação</em></h1>
                        <p className="selo-apoio">
                            Os critérios do selo para clínicas e consultórios ainda estão em preparação. A auditoria anual já pode começar no seu serviço.
                        </p>
                        <a className="btn btn-zap selo-topo-btn" href={ZAP_CLINICA} target="_blank" rel="noopener noreferrer">Quero a auditoria na minha clínica</a>
                    </div>
                    <SeloEquipe titulo="Auditoria feita por" pessoas={[ESTER]} />
                </div>
            </section>

            <SeloOQueE />

            <SeloFim
                titulo="Quer o selo na sua clínica?"
                texto="Tudo começa pela auditoria anual: vistoria todo mês, nota, plano de ação e acompanhamento até dezembro."
                botao="Falar sobre a auditoria"
                zap={ZAP_FIM}
            />
        </>
    );
}
