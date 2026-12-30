// Tudo o que o site mostra sai daqui: contato, equipe, segmentos e produtos.
// Preços conferidos na Cakto em 01/11/2026.

export const CONTATO = {
    // Comercial (99087-7378) desde 02/12/2026: o número da Ester fica só para clientes.
    whatsapp: "(21) 99087-7378",
    whatsappLink: "https://wa.me/5521990877378",
    email: "contato@treinavisa.com.br",
    instagram: "@treinavisa",
    instagramLink: "https://instagram.com/treinavisa",
    cnpj: "53.297.694/0001-37",
};

// Black November, onda de 11/11: até esta hora o <head> liga a classe bf-on e a página mostra o
// preço com o cupom; depois volta sozinha ao preço normal, sem novo deploy.
export const BF_FIM = "2026-12-01T00:00:00-03:00";
export const BF_CUPOM = "PORTAL11";

// Cada botão tem a frase dele: o relatório de origem do WhatsApp (ERP, card 10301) reconhece o
// botão pelo começo da mensagem. Duas frases nunca podem ser iguais nem começar uma com a outra.
export function whatsapp(texto: string) {
    return `${CONTATO.whatsappLink}?text=${encodeURIComponent(texto)}`;
}

export const LIVE = {
    titulo: "Festas de fim de ano na cozinha",
    com: "Rosalia Cova",
    quando: "Terça, 01/12",
    inclui: "Live de 3 horas, certificado de 3h, e-book da aula e grupo VIP",
    preco: "R$ 47",
    link: "https://live-festas.treinavisa.com.br",
    fim: "2026-12-01T17:00:00-03:00",
    replayPreco: "R$ 47",
    replayLink: "https://pay.cakto.com.br/3fcqajs_1241984",
    // Lote promocional: o replay sai por R$ 27 no checkout do ingresso até 15/11 (a LP vira em 16/11).
    lote: { replay: "R$ 27", ate: "15/11", fim: "2026-11-15T23:59:59-03:00" },
};

export type Pessoa = {
    nome: string;
    papel: string;
    bio: string;
    foto: string;
    link?: string;
    linkTexto?: string;
};

export const EQUIPE: Pessoa[] = [
    {
        nome: "Ester Caiafa",
        papel: "Fundadora · Enfermeira sanitarista",
        bio: "Especialista em Vigilância Sanitária pelo IVISA-Rio e pós-graduanda em Gestão de Clínicas. Atende clínicas de saúde, odontologia e estética, salões e ILPIs na Consultora Sanitária.",
        foto: "/fotos/ester-cacheada.webp",
        link: "https://www.consultorasanitaria.com.br",
        linkTexto: "Consultora Sanitária",
    },
    {
        nome: "Ana Roberta Ribeiro",
        papel: "Nutricionista · Alimentação",
        bio: "Especialista em Gerontologia e em Vigilância Sanitária, com experiência em fiscalização, auditoria e gestão sanitária de serviços de alimentação.",
        foto: "/fotos/ana.webp",
        link: "https://institucional-ana.consultorasanitaria.com.br",
        linkTexto: "Consultoria de alimentos",
    },
    {
        nome: "Rosalia Cova",
        papel: "Parceira · Nutricionista",
        bio: "Nutricionista formada há 35 anos, com mais de 20 anos de fiscalização no IVISA-Rio e mais de 5 mil capacitados.",
        foto: "/fotos/rosalia.webp",
        link: LIVE.link,
        linkTexto: "Replay da live",
    },
];

export type Item = {
    nome: string;
    detalhe: string;
    preco?: string;
    black?: string; // preço na Black November (até BF_FIM)
    selo?: string; // rótulo acima do nome (ex.: "Nova versão 2026")
    link: string;
    botao: string;
};

export type Segmento = {
    slug: string;
    nome: string;
    para: string;
    resumo: string;
    quem: string;
    aprender: Item[];
    aplicar: Item[];
    contratar: Item[];
};

const VISTORIA_ESTER: Item = {
    nome: "Vistoria + Plano de Ação",
    detalhe: "Diagnóstico do seu estabelecimento, com plano de ação priorizado.",
    preco: "R$ 1.097 online · R$ 1.397 presencial",
    link: "https://vistoria.consultorasanitaria.com.br",
    botao: "Ver a vistoria",
};
const PERSONALIZADA_ESTER: Item = {
    nome: "Pasta Sanitária Personalizada",
    detalhe: "Documentos escritos para a rotina do seu serviço, com os dados do seu estabelecimento.",
    preco: "a partir de R$ 657",
    link: "https://pasta-sanitaria.consultorasanitaria.com.br",
    botao: "Ver a pasta",
};
const CONSULTORIA_360: Item = {
    nome: "Consultoria 360º",
    detalhe: "Acompanhamento sanitário anual com a Consultora Sanitária.",
    link: "https://www.consultorasanitaria.com.br/consultoria-360",
    botao: "Conhecer a consultoria",
};

export const SEGMENTOS: Segmento[] = [
    {
        slug: "alimentacao",
        nome: "Alimentação",
        para: "Restaurantes, padarias, confeitarias, cozinhas industriais, buffets e quem produz comida para vender.",
        resumo: "Replay da live, imersão, pastas prontas e consultoria",
        quem: "Com a nutricionista Ana Roberta e a convidada Rosalia Cova.",
        aprender: [
            {
                nome: "Replay: Festas de fim de ano na cozinha",
                detalhe: "Com Rosalia Cova. As 3 horas da live, para rever quando quiser, com acesso por 1 ano.",
                preco: LIVE.replayPreco,
                link: LIVE.link,
                botao: "Quero o replay",
            },
            {
                nome: "Imersão em Boas Práticas de Manipulação",
                detalhe: "Curso online com a nutricionista Ana Roberta.",
                preco: "R$ 97",
                black: "R$ 67,90",
                link: "https://pay.cakto.com.br/3aiebbp",
                botao: "Quero a imersão",
            },
        ],
        aplicar: [
            {
                nome: "Kit Pasta Sanitária para Serviços de Alimentação",
                detalhe: "54 documentos: Manual de Boas Práticas, POPs, planilhas e checklists.",
                preco: "R$ 47,99",
                black: "R$ 33,59",
                link: "https://lp-pasta-alimentos.consultorasanitaria.com.br",
                botao: "Ver o kit",
            },
            {
                nome: "Kit Pasta Sanitária para Padaria, Confeitaria e Boleria",
                detalhe: "112 documentos para padaria, confeitaria e boleria.",
                preco: "R$ 97",
                black: "R$ 67,90",
                link: "https://lp-padaria.consultorasanitaria.com.br",
                botao: "Ver o kit",
            },
        ],
        contratar: [
            {
                nome: "Pasta Sanitária Personalizada para Alimentação",
                detalhe: "Manual de Boas Práticas, POPs e planilhas feitos para a sua cozinha. Digital ou impressa.",
                preco: "a partir de R$ 557",
                link: "https://pasta-personalizada-alimentos.consultorasanitaria.com.br",
                botao: "Ver a pasta",
            },
            {
                nome: "Vistoria + Plano de Ação para alimentação",
                detalhe: "Diagnóstico técnico da sua cozinha, com plano de ação priorizado.",
                preco: "R$ 1.097 online · R$ 1.397 presencial",
                link: "https://vistoria-alimentos.consultorasanitaria.com.br",
                botao: "Ver a vistoria",
            },
            {
                nome: "Consultoria com a Ana Roberta",
                detalhe: "Acompanhamento sanitário para negócios de alimentação, do diagnóstico à rotina.",
                link: "https://institucional-ana.consultorasanitaria.com.br",
                botao: "Falar com a Ana",
            },
        ],
    },
    {
        slug: "estetica-e-beleza",
        nome: "Estética e beleza",
        para: "Clínicas de estética, esteticistas, salões, manicures, pedicures e nail designers.",
        resumo: "Pastas prontas, vistoria e consultoria",
        quem: "Com a enfermeira sanitarista Ester Caiafa.",
        aprender: [],
        aplicar: [
            {
                nome: "Pasta Sanitária para Estética",
                selo: "Nova versão 2026",
                detalhe: "Reformulada e mais completa: modelos de POPs, termos, fichas, registros e planilhas, com marcadores para os seus dados.",
                link: "https://estetica.consultorasanitaria.com.br",
                botao: "Ver a pasta",
            },
            {
                nome: "Pasta Sanitária para Manicure, Pedicure e Nail Design",
                detalhe: "Pasta pronta para o atendimento de unhas.",
                preco: "R$ 97",
                black: "R$ 67,90",
                link: "https://manicure.consultorasanitaria.com.br",
                botao: "Ver a pasta",
            },
        ],
        contratar: [PERSONALIZADA_ESTER, VISTORIA_ESTER, CONSULTORIA_360],
    },
    {
        slug: "saude",
        nome: "Saúde",
        para: "Clínicas e consultórios médicos e odontológicos, centros cirúrgicos, CME, clínicas com internação e demais serviços de saúde.",
        resumo: "Revestimentos, vistoria e consultoria",
        quem: "Com a enfermeira sanitarista Ester Caiafa.",
        aprender: [],
        aplicar: [
            {
                nome: "Biblioteca de Revestimentos para Clínicas e Consultórios",
                detalhe: "Referência de revestimentos para a obra ou a reforma da clínica.",
                preco: "R$ 97",
                black: "R$ 67,90",
                link: "https://revestimentos.consultorasanitaria.com.br",
                botao: "Ver a biblioteca",
            },
        ],
        contratar: [PERSONALIZADA_ESTER, VISTORIA_ESTER, CONSULTORIA_360],
    },
    {
        slug: "ilpi",
        nome: "ILPI",
        para: "Instituições de longa permanência para idosos e casas de repouso.",
        resumo: "Pasta pronta, kits e consultoria",
        quem: "Com a enfermeira sanitarista Ester Caiafa e a nutricionista Ana Roberta.",
        aprender: [],
        aplicar: [
            {
                nome: "Pasta Sanitária Básica para ILPI",
                detalhe: "Mais de 30 POPs prontos e editáveis. Na mesma página: kits de nutrição, de gestão e oficinas para idosos.",
                preco: "R$ 67",
                link: "https://lp-pasta-ilpi.consultorasanitaria.com.br",
                botao: "Ver a pasta",
            },
        ],
        contratar: [VISTORIA_ESTER, CONSULTORIA_360],
    },
];

export function segmento(slug: string) {
    return SEGMENTOS.find((s) => s.slug === slug);
}
