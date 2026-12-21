import type { Metadata } from "next";
import Link from "next/link";
import HeroHome from "@/components/HeroHome";
import ItemCard from "@/components/ItemCard";
import Contato from "@/components/Contato";
import { EQUIPE, SEGMENTOS, segmento } from "@/content/site";
import { ARTIGOS, dataLonga } from "@/content/artigos";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
    const aulas = segmento("alimentacao")!.aprender;
    const ultimo = ARTIGOS[0];

    return (
        <>
            <HeroHome />

            {/* Calendário da Black November, desenhado pelo bf26.js. */}
            <div data-bf26-casa="" data-onda="vitrine" />

            <section className="secao" id="segmentos">
                <div className="wrap">
                    <div className="secao-cabeca">
                        <span className="kicker">Por tipo de negócio</span>
                        <h2>O que o TreinaVISA tem para o seu negócio</h2>
                        <p>Em cada um: o que aprender, o que aplicar já e o que contratar quando precisar de alguém do seu lado.</p>
                    </div>
                    <div className="segs">
                        {SEGMENTOS.map((s) => (
                            <Link key={s.slug} href={`/${s.slug}`} className="cartao seg">
                                <h3>{s.nome}</h3>
                                <p>{s.para}</p>
                                <span className="seg-tem">{s.resumo}</span>
                                <span className="seg-ir">Ver soluções →</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="secao" id="aulas" style={{ background: "#fff", borderTop: "1px solid var(--borda)", borderBottom: "1px solid var(--borda)" }}>
                <div className="wrap">
                    <div className="secao-cabeca">
                        <span className="kicker">Aulas abertas</span>
                        <h2>Para aprender com quem conhece a rotina da fiscalização</h2>
                    </div>
                    <div className="itens">
                        {aulas.map((a) => <ItemCard key={a.nome} item={a} />)}
                    </div>
                </div>
            </section>

            <section className="secao" id="equipe">
                <div className="wrap">
                    <div className="secao-cabeca">
                        <span className="kicker">Quem está por trás</span>
                        <h2>A equipe do TreinaVISA</h2>
                    </div>
                    <div className="ppl">
                        {EQUIPE.map((p) => (
                            <article key={p.nome} className="cartao pessoa">
                                <img src={p.foto} alt={p.nome} loading="lazy" />
                                <div>
                                    <h3>{p.nome}</h3>
                                    <span className="papel">{p.papel}</span>
                                    <p>{p.bio}</p>
                                    {p.link && <a href={p.link}>{p.linkTexto} →</a>}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {ultimo && (
                <section className="secao">
                    <div className="wrap">
                        <div className="secao-cabeca">
                            <span className="kicker">Blog</span>
                            <h2>Para ler antes da próxima inspeção</h2>
                        </div>
                        <div className="posts">
                            <Link href={`/blog/${ultimo.slug}`} className="cartao post">
                                <span className="post-meta">{ultimo.segmento} · {dataLonga(ultimo.data)} · {ultimo.leitura} min</span>
                                <h3>{ultimo.titulo}</h3>
                                <p>{ultimo.resumo}</p>
                                <span className="post-ir">Ler o artigo →</span>
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            <section className="secao" id="contato" style={{ background: "#fff", borderTop: "1px solid var(--borda)" }}>
                <div className="wrap">
                    <div className="secao-cabeca">
                        <span className="kicker">Contato</span>
                        <h2>Conte o que o seu negócio precisa</h2>
                        <p>A gente responde pelo WhatsApp e indica o caminho certo: aula, pasta pronta ou serviço.</p>
                    </div>
                    <Contato />
                </div>
            </section>
        </>
    );
}
