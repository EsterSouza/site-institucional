export type Bloco =
    // `link` fecha o parágrafo, depois do texto.
    | { tipo: "p"; texto: string; link?: { rotulo: string; href: string } }
    // Com `numero`, o título vira uma faixa azul; `destaque` é o dado que abre a seção.
    | { tipo: "h2"; texto: string; numero?: number; destaque?: { valor: string; texto: string } }
    // Barras horizontais, de 0 a 100%.
    | { tipo: "grafico"; titulo: string; barras: { rotulo: string; valor: number }[]; legenda: string }
    | { tipo: "confira"; texto: string }
    | { tipo: "lista"; itens: string[] }
    | { tipo: "nota"; texto: string }
    | { tipo: "cta"; texto: string; rotulo: string; href: string; segundo?: { rotulo: string; href: string } }
    | { tipo: "lei"; artigo: string; paragrafos: string[]; destaques?: string[] }
    | { tipo: "etapas"; itens: { titulo: string; texto: string }[] }
    | { tipo: "tabela"; colunas: string[]; linhas: string[][] }
    | { tipo: "imagem"; src: string; alt: string; legenda: string; largura: number; altura: number }
    // Lista os H2 do artigo com link para cada um.
    | { tipo: "sumario" }
    | { tipo: "faq"; itens: { pergunta: string; resposta: string }[] }
    // Chamada para material gratuito, com a capa ao lado.
    | { tipo: "isca"; titulo: string; texto: string; rotulo: string; href: string; capa: string };

export type Artigo = {
    slug: string;
    titulo: string;
    resumo: string;
    data: string;
    autora: string;
    segmento: string;
    leitura: number;
    blocos: Bloco[];
    fonte?: string;
    // Foto do topo do artigo.
    capa?: { src: string; alt: string };
    // Imagem 1200x630 para o compartilhamento em rede social e WhatsApp.
    compartilhar?: { src: string; alt: string };
};
