import type { Metadata } from "next";
import Link from "next/link";
import { SeloOQueE } from "@/components/Selo";

// Entrada geral do Selo TreinaVISA. Cada tipo de serviço tem o seu link (o QR da placa leva direto a ele).

export const metadata: Metadata = {
    title: "Selo TreinaVISA: Padrão em Conformidade Sanitária",
    description:
        "O Selo TreinaVISA reconhece as unidades com auditoria sanitária anual que mantiveram o padrão sanitário o ano todo. Veja os critérios de cada tipo de serviço.",
    alternates: { canonical: "/selo" },
};

export default function Selo() {
    return (
        <>
            <section className="selo-topo">
                <div className="wrap">
                    <div className="selo-topo-texto">
                        <span className="kicker">Selo TreinaVISA</span>
                        <h1>Padrão em <em>Conformidade Sanitária</em></h1>
                        <p className="selo-apoio">Escolha o tipo de serviço para ver os critérios do selo.</p>
                    </div>
                    <div className="selo-tipos">
                        <Link href="/selo/ilpi" className="cartao">
                            <b>ILPI</b>
                            <span>Os seis critérios de 2026</span>
                        </Link>
                        <Link href="/selo/clinicas" className="cartao">
                            <b>Clínicas e consultórios</b>
                            <span>Critérios em preparação</span>
                        </Link>
                    </div>
                </div>
            </section>
            <SeloOQueE />
        </>
    );
}
