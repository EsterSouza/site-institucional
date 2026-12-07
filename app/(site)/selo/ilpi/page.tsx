import type { Metadata } from "next";
import { whatsapp } from "@/content/site";
import { ANA, ESTER, SeloEquipe, SeloFim, SeloOQueE } from "@/components/Selo";

// Destino do QR code da placa do Selo TreinaVISA 2026 nas ILPIs. O endereço /selo/ilpi fica gravado
// na placa: nunca mudar nem redirecionar. Só os critérios da ILPI; clínicas ficam em /selo/clinicas.
// Sem lista de unidades que receberam o selo (Ester, 03/12/2026). O selo não é prêmio nem certificação.
// Texto tirado de "regras-selo-2026.html" (C:\Saas\App\docs\selo-treinavisa).

export const metadata: Metadata = {
    title: "Selo TreinaVISA 2026 para ILPI: os critérios",
    description:
        "Os seis critérios do Selo TreinaVISA 2026 para ILPI, dado às instituições com auditoria sanitária anual que mantiveram o padrão sanitário o ano todo.",
    alternates: { canonical: "/selo/ilpi" },
};

// PDF das regras no Drive da Ester, com link público (sessão da placa, 05/12/2026).
const REGRAS_PDF = "https://drive.google.com/file/d/1FJHQMJ8AMhBa3wHKU_5x5xjhVVAUoObv/view";
const ZAP_ILPI = whatsapp("Olá! Vim pela página do Selo TreinaVISA e quero a auditoria anual na minha ILPI.");
const ZAP_FIM = whatsapp("Olá! Vim pela página do Selo TreinaVISA de ILPI e quero conhecer a auditoria sanitária anual.");

const CRITERIOS = [
    {
        t: "Nota acima de 90%",
        d: "A média das vistorias da segunda metade do período ficou acima de 90%, e a de dezembro também.",
    },
    {
        t: "Risco no mínimo Aceitável",
        d: "Depois da primeira vistoria, nenhuma foi classificada como Tolerável ou Inaceitável.",
    },
    { t: "Nenhuma interdição", d: "A unidade não sofreu interdição em 2026." },
    { t: "Nenhuma multa recente", d: "A vigilância sanitária não aplicou multa à unidade nos últimos seis meses." },
    {
        t: "Nenhum risco imediato",
        d: "Nenhum item crítico ficou em risco imediato nas vistorias de 2026, inclusive na de dezembro.",
    },
    {
        t: "Plano de ação em dia",
        d: "A unidade corrigiu pelo menos 80% das pendências com prazo vencido, e a consultoria conferiu cada correção.",
    },
];

const FAIXAS = [
    { nome: "Alto padrão", nota: "90 ou mais, sem item crítico não cumprido", cor: "alto" },
    { nome: "Aceitável", nota: "De 75 a 89, ou 90 ou mais com algum item crítico não cumprido", cor: "aceitavel" },
    { nome: "Tolerável", nota: "De 60 a 74", cor: "toleravel" },
    { nome: "Inaceitável", nota: "Abaixo de 60", cor: "inaceitavel" },
];

export default function SeloIlpi() {
    return (
        <>
            <section className="selo-topo">
                <div className="wrap selo-topo-in com-arte">
                    <div className="selo-topo-texto">
                        <span className="kicker">Selo TreinaVISA 2026 · ILPI</span>
                        <h1>Padrão em <em>Conformidade Sanitária</em></h1>
                        <p className="selo-apoio">
                            Esta ILPI recebeu o Selo TreinaVISA 2026 porque cumpriu todos os critérios da auditoria do ano.
                        </p>
                        <a className="btn btn-branco selo-topo-btn" href="#ilpi">Ver os critérios</a>
                    </div>
                    <img
                        className="selo-arte"
                        src="/selo/selo-treinavisa-2026-ilpi.webp"
                        alt="Selo TreinaVISA 2026: Esta unidade recebeu o Selo TreinaVISA 2026, Padrão em Conformidade Sanitária"
                        width={800}
                        height={799}
                    />
                    <SeloEquipe titulo="Auditoria feita por" pessoas={[ESTER, ANA]} />
                </div>
            </section>

            <SeloOQueE />

            <section className="secao selo-branca" id="ilpi">
                <div className="wrap">
                    <div className="secao-cabeca">
                        <span className="kicker">Critérios de 2026</span>
                        <h2>Os seis critérios que a ILPI cumpriu</h2>
                        <p>Os seis valem juntos: se um deles falta, a unidade não recebe o selo do ano.</p>
                    </div>
                    <ol className="selo-criterios">
                        {CRITERIOS.map((c) => (
                            <li key={c.t}>
                                <h3>{c.t}</h3>
                                <p>{c.d}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="selo-nota">
                        <div className="selo-nota-texto">
                            <h3>Como ler a nota da vistoria</h3>
                            <p>
                                A nota mostra quanto a ILPI atende ao roteiro de inspeção, montado com a RDC Anvisa nº 502/2021 e, no Estado do Rio de Janeiro, com a Lei Estadual nº 8.049/2018.
                            </p>
                            <p>Um item crítico não cumprido impede o Alto padrão, mesmo com nota acima de 90. A unidade ainda pode receber o selo se cumprir todos os critérios.</p>
                        </div>
                        <ul className="selo-faixas" aria-label="Classificação de risco por nota">
                            {FAIXAS.map((f) => (
                                <li key={f.nome} className={`selo-faixa-${f.cor}`}>
                                    <b>{f.nome}</b>
                                    <span>{f.nota}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="selo-mais">
                        <details>
                            <summary>Qual período a avaliação considera</summary>
                            <p>A avaliação de 2026 considera todas as vistorias de auditoria feitas na unidade no ano, da primeira até a de dezembro. A quantidade de auditorias feitas em cada unidade também é levada em consideração.</p>
                            <p>
                                As primeiras vistorias mostram o ponto de partida de cada unidade. Parte das correções pedidas no início depende de obra, compra ou contratação, e precisa de tempo para ficar pronta. Por isso, a média de nota exigida considera só a segunda metade do período avaliado. Os meses anteriores também contam, de outra forma, porque a partir da segunda vistoria nenhuma pode ter ficado em situação de risco.
                            </p>
                            <p>
                                Para uma unidade acompanhada desde junho, a média é feita com as vistorias de outubro, novembro e dezembro. Para uma unidade acompanhada o ano inteiro, com as dos seis últimos meses. Uma vistoria abaixo de 90% nesse trecho não tira a unidade do selo, se a média passar de 90% e a de dezembro também.
                            </p>
                        </details>
                        <details>
                            <summary>De onde vem a classificação de risco</summary>
                            <p>
                                A classificação segue o Modelo de Avaliação de Riscos Potenciais (MARP), criado pelo pesquisador Marcus Vinícius Teixeira Navarro na tese de doutorado defendida na Universidade Federal da Bahia em 2007<sup>1</sup>. Ele nasceu de um problema conhecido da vigilância sanitária: na maior parte das situações, ela não consegue provar que uma falha vai causar um dano. Por isso o modelo trabalha com o risco potencial, que é a possibilidade de dano, mesmo antes de alguém se machucar.
                            </p>
                            <p>
                                No MARP, os itens do roteiro de inspeção são tirados das normas sanitárias e divididos em dois grupos. O item crítico é aquele que, sozinho, pode levar o serviço ao risco máximo. O item não crítico pesa no resultado, mas não leva o serviço ao risco máximo por conta própria. A conta junta os dois grupos, com peso maior para os críticos, e classifica o serviço em três níveis: aceitável, tolerável e inaceitável<sup>2</sup>.
                            </p>
                            <p>
                                Cada nível indica uma conduta. Com risco aceitável, a tendência é a liberação da licença sanitária. Com risco tolerável, o serviço é notificado para corrigir as falhas em prazo definido. Com risco inaceitável, a tendência é a interdição ou a suspensão das atividades<sup>2</sup>.
                            </p>
                            <p>
                                O método é usado pela vigilância sanitária estadual de Santa Catarina desde 2017. Primeiro foi aplicado em UTI, centro cirúrgico e central de material de hospitais, e hoje tem roteiros para outros serviços, como endoscopia, farmácia, laboratório, diálise, nutrição e radiologia. Os resultados de 2017 a 2019 foram publicados em 2021 na revista Vigilância Sanitária em Debate, da Fiocruz<sup>2</sup>.
                            </p>
                        </details>
                        <details>
                            <summary>Como o InspecVISA aplica o método</summary>
                            <p>As vistorias do TreinaVISA são feitas no InspecVISA, o sistema de inspeção da consultoria. Ele segue a lógica do MARP e adapta a conta à rotina de uma auditoria mensal.</p>
                            <ul className="conferido">
                                <li>O roteiro de cada tipo de serviço é montado com itens tirados da legislação sanitária, com a norma citada em cada item.</li>
                                <li>Cada item é marcado como crítico ou não crítico pelo critério do MARP. Na ILPI, é crítico o item cuja falha pode fazer mal ao residente sem depender de outra falha, e também a falta que a lei pune com interdição, como licença sanitária e responsável técnico.</li>
                                <li>Cada item recebe uma de quatro respostas: cumpre, não cumpre, não se aplica ou não observado. A resposta fechada deixa a vistoria mais objetiva e repetível de um mês para o outro.</li>
                                <li>A nota vai de 0 a 100. A falha em item crítico pesa mais, e desde novembro de 2026 pesa também a gravidade do que foi visto: pontual, sistêmica ou risco imediato. As vistorias anteriores mantêm a nota com que foram entregues. A falha que se repete de uma vistoria para outra pesa mais a cada vez.</li>
                                <li>O relatório mantém os três níveis do MARP e acrescenta o Alto padrão, para a unidade com nota de 90 ou mais e nenhum item crítico em falha. As faixas de nota são do TreinaVISA, feitas para a escala de 0 a 100 do relatório.</li>
                            </ul>
                        </details>
                        <details>
                            <summary>Como o selo chega à unidade</summary>
                            <p>
                                A entrega é feita depois da vistoria de dezembro. Essa vistoria confere, de forma objetiva, os itens que ainda estavam pendentes, se a nota se manteve e se todos os critérios foram cumpridos. A unidade que cumprir todos eles recebe a placa do Selo TreinaVISA 2026, com o QR code que traz a esta página.
                            </p>
                            <p>
                                A unidade que não receber o selo recebe a indicação do critério que faltou, para orientar o trabalho do próximo ciclo. Multas e interdições são conferidas nos diários oficiais e confirmadas com a gestão de cada unidade.
                            </p>
                        </details>
                        <details>
                            <summary>Os critérios mudam nos próximos anos</summary>
                            <p>
                                Os critérios desta página valem para o selo de 2026. Para 2027, já está previsto mais um critério: nenhuma pendência crítica com prazo vencido em aberto na vistoria de dezembro. Qualquer outra mudança será comunicada às unidades contratantes com antecedência, antes do início do período avaliado.
                            </p>
                        </details>
                    </div>

                    <a className="btn btn-linha selo-regras" href={REGRAS_PDF} target="_blank" rel="noopener noreferrer">
                        Regras completas do selo (PDF)
                    </a>

                    <div className="selo-refs">
                        <p>
                            1. NAVARRO, Marcus Vinícius Teixeira. <i>Conceito e controle de riscos à saúde em radiodiagnóstico</i>: uma abordagem de vigilância sanitária. 2007. Tese (Doutorado). Universidade Federal da Bahia, Salvador, 2007.
                        </p>
                        <p>
                            2. NAVARRO, Marcus Vinícius Teixeira et al. Avaliação do risco potencial: da teoria à prática em Vigilância Sanitária. <i>Vigilância Sanitária em Debate</i>, Rio de Janeiro, v. 9, n. 3, p. 32-39, 2021. DOI:{" "}
                            <a href="https://doi.org/10.22239/2317-269X.01825" target="_blank" rel="noopener noreferrer">10.22239/2317-269X.01825</a>.
                        </p>
                    </div>

                    <div className="selo-chamada">
                        <p>Quer esse acompanhamento na sua ILPI?</p>
                        <a className="btn btn-zap" href={ZAP_ILPI} target="_blank" rel="noopener noreferrer">Quero a auditoria na minha ILPI</a>
                    </div>
                </div>
            </section>

            <SeloFim
                titulo="Quer o selo na sua ILPI?"
                texto="Tudo começa pela auditoria anual: vistoria todo mês, nota, plano de ação e acompanhamento até dezembro, com a enfermeira sanitarista e a nutricionista."
                botao="Falar sobre a auditoria"
                zap={ZAP_FIM}
            />
        </>
    );
}
