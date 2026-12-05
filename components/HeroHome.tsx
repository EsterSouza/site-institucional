import Link from "next/link";

// Topo da home: a frase que define o TreinaVISA e as três portas (cursos e pastas, Ester, Ana).
// Substituiu o destaque da live da Rosalia em 05/12/2026 (frase B escolhida pela Ester).

export default function HeroHome() {
    return (
        <section className="casa">
            <div className="wrap casa-in">
                <div className="casa-texto">
                    <span className="kicker">TreinaVISA · hub de soluções sanitárias</span>
                    <h1>Educação e consultoria sanitária <em>para cada tipo de negócio.</em></h1>
                    <p className="casa-apoio">Alimentação, estética e beleza, saúde e ILPI, com aulas, pastas prontas e consultoria.</p>
                </div>
                <nav className="portas" aria-label="O que o TreinaVISA oferece">
                    <Link href="/#segmentos" className="porta porta-cursos">
                        <span className="porta-marca" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M2 7l10-4 10 4-10 4z" />
                                <path d="M6 9v5c0 1.5 3 3 6 3s6-1.5 6-3V9" />
                            </svg>
                        </span>
                        <span className="porta-texto">
                            <b>Cursos e pastas prontas</b>
                            <span>Aulas, cursos e documentos prontos para cada tipo de negócio.</span>
                        </span>
                        <span className="porta-seta" aria-hidden="true">→</span>
                    </Link>
                    <a href="https://www.consultorasanitaria.com.br" className="porta">
                        <img src="/fotos/ester.webp" alt="" width={56} height={70} />
                        <span className="porta-texto">
                            <b>Saúde, estética e ILPI</b>
                            <span>A enfermeira sanitarista Ester Caiafa faz a vistoria, a pasta personalizada e a auditoria anual.</span>
                        </span>
                        <span className="porta-seta" aria-hidden="true">→</span>
                    </a>
                    <a href="https://institucional-ana.consultorasanitaria.com.br" className="porta">
                        <img src="/fotos/ana.webp" alt="" width={56} height={70} />
                        <span className="porta-texto">
                            <b>Alimentação</b>
                            <span>A nutricionista Ana Roberta faz o diagnóstico, a documentação e o treinamento da equipe.</span>
                        </span>
                        <span className="porta-seta" aria-hidden="true">→</span>
                    </a>
                </nav>
            </div>
        </section>
    );
}
