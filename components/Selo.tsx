import Link from "next/link";
import { SEGMENTOS } from "@/content/site";

// Peças comuns às páginas do Selo TreinaVISA (/selo, /selo/ilpi, /selo/clinicas).
// Sem emblema: o desenho do selo ainda não foi definido (Ester, 03/12/2026).

export const ESTER = {
    nome: "Ester Caiafa",
    papel: "Enfermeira sanitarista, especialista em vigilância sanitária pelo IVISA-Rio",
    foto: "/fotos/ester.webp",
};
export const ANA = {
    nome: "Ana Roberta Ribeiro",
    papel: "Nutricionista, especialista em gerontologia e em vigilância sanitária",
    foto: "/fotos/ana.webp",
};

export function SeloEquipe({ pessoas, titulo }: { pessoas: (typeof ESTER)[]; titulo: string }) {
    return (
        <div className="selo-equipe">
            <span className="selo-equipe-titulo">{titulo}</span>
            <ul>
                {pessoas.map((p) => (
                    <li key={p.nome}>
                        <img src={p.foto} alt={p.nome} width={64} height={80} />
                        <div>
                            <b>{p.nome}</b>
                            <span>{p.papel}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function SeloOQueE() {
    return (
        <section className="secao" id="o-que-e">
            <div className="wrap">
                <div className="secao-cabeca">
                    <span className="kicker">O que o selo quer dizer</span>
                    <h2>A unidade manteve o padrão sanitário o ano inteiro</h2>
                    <p>Recebe o selo toda unidade que cumpre os critérios, sem disputa e sem limite de premiadas.</p>
                </div>
                <ol className="selo-passos">
                    <li className="cartao">
                        <h3>Vistoria todo mês</h3>
                        <p>A consultoria vistoria a unidade, dá a nota e aponta o que precisa ser corrigido.</p>
                    </li>
                    <li className="cartao">
                        <h3>Correção conferida</h3>
                        <p>A pendência só conta como corrigida depois que a consultoria confere na vistoria.</p>
                    </li>
                    <li className="cartao">
                        <h3>Prova em dezembro</h3>
                        <p>A vistoria de dezembro confere se a nota se manteve e se todos os critérios foram cumpridos.</p>
                    </li>
                </ol>
                <p className="selo-aviso">
                    O selo é um reconhecimento da consultoria TreinaVISA. Ele não substitui a licença sanitária nem a avaliação dos órgãos de vigilância sanitária.
                </p>
            </div>
        </section>
    );
}

export function SeloFim({ titulo, texto, botao, zap }: { titulo: string; texto: string; botao: string; zap: string }) {
    return (
        <section className="secao selo-fim">
            <div className="wrap selo-fim-in">
                <div className="selo-fim-texto">
                    <span className="kicker">Auditoria sanitária anual</span>
                    <h2>{titulo}</h2>
                    <p>{texto}</p>
                    <a className="btn btn-zap" href={zap} target="_blank" rel="noopener noreferrer">{botao}</a>
                </div>
                <div className="selo-hub">
                    <p>A TreinaVISA também tem aulas, pastas prontas e vistorias para cada tipo de negócio.</p>
                    <nav className="chips" aria-label="Tipos de negócio">
                        {SEGMENTOS.map((s) => (
                            <Link key={s.slug} href={`/${s.slug}`}>{s.nome}</Link>
                        ))}
                    </nav>
                </div>
            </div>
        </section>
    );
}
