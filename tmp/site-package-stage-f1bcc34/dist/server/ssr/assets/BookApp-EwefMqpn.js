import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/book-data.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var chapters = [
	{
		id: "sumario",
		number: "N",
		title: "Carta de Navegação",
		short: "Comece aqui",
		part: "Prelúdio",
		status: "Disponível",
		description: "O mapa do livro, os princípios da v2 e a rota recomendada para a primeira sessão."
	},
	{
		id: "fundamentos",
		number: "00",
		title: "Fundamentos da v2",
		short: "Fundamentos",
		part: "Prelúdio",
		status: "Disponível",
		description: "As regras de autoridade, progressão e balanceamento que sustentam todo o livro."
	},
	{
		id: "criacao",
		number: "01",
		title: "Criação de Personagem",
		short: "Criação",
		part: "Parte I · A Tripulação",
		status: "Disponível",
		description: "Dez escolhas independentes para transformar uma ideia em uma lenda de 1º nível."
	},
	{
		id: "origens",
		number: "02",
		title: "Origens",
		short: "Origens",
		part: "Parte I · A Tripulação",
		status: "Disponível",
		description: "Ancestralidades e comunidades descrevem corpo, cultura e o lugar de onde você partiu."
	},
	{
		id: "classes",
		number: "03",
		title: "Classes e Subclasses",
		short: "Classes",
		part: "Parte I · A Tripulação",
		status: "Disponível",
		description: "Seu modo de enfrentar perigos. O Duelista abre o primeiro recorte jogável da v2."
	},
	{
		id: "tripulacao",
		number: "04",
		title: "Vida em Tripulação",
		short: "Tripulação",
		part: "Parte I · A Tripulação",
		status: "Disponível",
		description: "Funções de bordo, Sonhos e vínculos que fazem o grupo navegar na mesma direção."
	},
	{
		id: "dominios",
		number: "05",
		title: "Domínios e Técnicas",
		short: "Domínios",
		part: "Parte II · Poderes do Mar",
		status: "Disponível",
		description: "Cartas, mão, aquisição e o primeiro conjunto de técnicas de Lâmina e Graça."
	},
	{
		id: "haki",
		number: "06",
		title: "Haki",
		short: "Haki",
		part: "Parte II · Poderes do Mar",
		status: "Em construção",
		description: "Despertar, treinamento e técnicas que disputam espaço com suas cartas de domínio."
	},
	{
		id: "frutas",
		number: "07",
		title: "Frutas do Diabo",
		short: "Frutas",
		part: "Parte II · Poderes do Mar",
		status: "Em construção",
		description: "Frutas como domínios completos: poder expressivo, crescimento e fraquezas reais."
	},
	{
		id: "equipamentos",
		number: "08",
		title: "Armas e Equipamentos",
		short: "Equipamentos",
		part: "Parte III · Aventuras",
		status: "Em construção",
		description: "Lâminas, ferramentas, estilos especiais e tesouros sem transformar itens em uma segunda classe."
	},
	{
		id: "navios",
		number: "09",
		title: "Navios e Viagens",
		short: "Navios",
		part: "Parte III · Aventuras",
		status: "Em construção",
		description: "O navio como lar, recurso coletivo e palco para jornadas entre ilhas."
	},
	{
		id: "mestre",
		number: "10",
		title: "Conduzindo o Grande Mar",
		short: "Para o mestre",
		part: "Parte IV · O Mundo",
		status: "Em construção",
		description: "Ilhas, facções, recompensas, adversários e campanhas com ritmo de saga."
	},
	{
		id: "referencia",
		number: "R",
		title: "Referência Rápida",
		short: "Referência",
		part: "Apêndices",
		status: "Disponível",
		description: "Resumo da criação, termos essenciais e um personagem pronto para jogar."
	}
];
var creationSteps = [
	["Conceito", "Resuma quem você quer interpretar em uma frase."],
	["Ancestralidade", "Escolha seu corpo e duas habilidades naturais."],
	["Comunidade", "Defina a cultura que formou sua visão do mundo."],
	["Classe", "Escolha como você enfrenta perigos e conflitos."],
	["Subclasse", "Determine sua especialização dentro da classe."],
	["Poder", "Decida se começa sem Fruta ou com uma Fruta permitida."],
	["Domínios", "Use Nuclear + Flexível, ou Nuclear + domínio da Fruta."],
	["Função", "Escolha o que você faz pela tripulação."],
	["Sonho", "Escreva sua grande ambição e o primeiro Marco."],
	["Detalhes", "Finalize Experiências, Vínculos, equipamento e aparência."]
];
var domainCards = [
	{
		domain: "Lâmina",
		level: 1,
		name: "Postura Calculada",
		type: "Talento",
		swap: 0,
		text: "Quando um adversário em alcance Corpo a Corpo errar um ataque contra você, receba +1 em sua próxima rolagem de ataque contra ele antes que o holofote volte ao mestre.",
		tags: ["duelo", "resposta"]
	},
	{
		domain: "Lâmina",
		level: 1,
		name: "Corte de Pressão",
		type: "Talento",
		swap: 1,
		text: "Ao obter sucesso em um ataque com arma, marque 1 Ponto de Fadiga para empurrar o alvo até alcance Próximo ou destruir uma cobertura mundana ao alcance do golpe.",
		tags: ["posição", "cenário"]
	},
	{
		domain: "Lâmina",
		level: 1,
		name: "Nome da Lâmina",
		type: "Talento",
		swap: 0,
		text: "Dê um nome à sua arma e conte por que ela importa. Uma vez por sessão, ao agir de acordo com esse vínculo, use uma Experiência adequada sem gastar Esperança.",
		tags: ["interpretação", "experiência"]
	},
	{
		domain: "Graça",
		level: 1,
		name: "Provocação Elegante",
		type: "Talento",
		swap: 1,
		text: "Faça um teste de Presença contra um adversário Próximo. Em um sucesso, ele fica Vulnerável até causar dano a você ou até o fim da cena.",
		tags: ["social", "controle"]
	},
	{
		domain: "Graça",
		level: 1,
		name: "Passo Teatral",
		type: "Talento",
		swap: 0,
		text: "Após obter sucesso com Esperança em um teste de ação, mova-se até alcance Próximo sem teste adicional e descreva como você toma o centro da cena.",
		tags: ["movimento", "esperança"]
	},
	{
		domain: "Graça",
		level: 1,
		name: "Leia a Sala",
		type: "Talento",
		swap: 0,
		text: "Ao observar uma reunião por alguns instantes, faça um teste de Instinto. Em um sucesso, descubra quem possui mais influência, quem está desconfortável ou o que mudaria o clima.",
		tags: ["informação", "interação"]
	}
];
var sampleCharacter = {
	name: "Amaya Vento-Cortante",
	pitch: "Uma duelista de aldeia portuária que deseja cortar as correntes de toda pessoa escravizada.",
	ancestry: "Humana",
	community: "Aldeia de Mar Tranquilo — Dissidente",
	className: "Duelista",
	subclass: "Espadachim",
	role: "Combatente — Duelista de Convés",
	dream: "Libertar cada porto controlado pelo homem que destruiu minha aldeia.",
	experiences: ["Duelos no cais +2", "Conheço o preço da liberdade +2"],
	domains: ["Lâmina", "Graça"],
	cards: ["Nome da Lâmina", "Passo Teatral"]
};
//#endregion
//#region app/BookApp.tsx
var import_jsx_runtime = require_jsx_runtime();
function RuleBlock({ tone = "regra", title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: `rule-block tone-${tone}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: {
			regra: "Regra",
			custo: "Custo e limite",
			exemplo: "Exemplo",
			playtest: "Nota de playtest"
		}[tone] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children })] })]
	});
}
function SectionTitle({ number, title, lead }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "section-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }), lead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lead })] })]
	});
}
function RuleCard({ label, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rule-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children })
		]
	});
}
function DomainCards() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "domain-grid",
		children: domainCards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: `domain-card ${card.domain === "Lâmina" ? "blade" : "grace"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: card.level }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						card.domain,
						" · ",
						card.type
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: card.name })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: ["↻ ", card.swap] })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: card.text }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { children: card.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tag }, tag)) })
			]
		}, card.name))
	});
}
function ComingSoon({ chapter }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "chapter-opener compact-opener",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: chapter.part }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "chapter-mark",
				children: chapter.number
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: chapter.title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "chapter-deck",
				children: chapter.description
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "book-section construction",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "construction-stamp",
				children: "Em construção"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Esta rota já está no mapa." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O capítulo será escrito depois que o núcleo de criação e combate passar pelo primeiro ciclo de playtest. Assim, novas opções nascem sobre uma base estável." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
				tone: "playtest",
				title: "Critério para abrir este capítulo",
				children: "Cada regra nova precisa preservar uma escolha real, usar os recursos existentes de Daggerheart e criar consequências que também apareçam na ficção."
			})
		]
	})] });
}
function Summary({ onOpen }) {
	const parts = [...new Set(chapters.map((chapter) => chapter.part))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cover-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "compass-rose",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "✦" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "edition",
				children: "Livro v2 · Playtest 0.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ONE PIECE" }), "DAGGERHEART"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "cover-subtitle",
				children: "Manual Náutico de Aventuras no Grande Mar"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "cover-rule",
				children: "Regras homebrew não oficiais"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => onOpen("fundamentos"),
				children: ["Iniciar a jornada ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" })]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "book-section toc-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				number: "N",
				title: "Carta de Navegação",
				lead: "Use este sumário como o mapa da campanha. Capítulos marcados como disponíveis já formam um recorte jogável; os demais mostram para onde a v2 seguirá."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "legend",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "available" }), " Disponível"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Em construção"] })]
			}),
			parts.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "toc-part",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: part }), chapters.filter((chapter) => chapter.part === part && chapter.id !== "sumario").map((chapter) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => onOpen(chapter.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: chapter.number }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: chapter.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: chapter.description })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: chapter.status === "Disponível" ? "ready" : "",
							children: chapter.status
						})
					]
				}, chapter.id))]
			}, part)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
				title: "Como ler regras",
				children: "Texto comum explica intenção e ficção. Caixas coloridas guardam procedimentos, custos, exemplos e pontos ainda em teste. Quando uma regra específica contradiz uma regra geral, a específica prevalece."
			})
		]
	})] });
}
function FoundationsChapter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chapter-opener foundations-opener",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Prelúdio · Regras do horizonte" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chapter-mark",
					children: "00"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Fundamentos",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"da v2"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "chapter-deck",
					children: "Este capítulo é a bússola mecânica do livro. Quando uma opção nova levantar dúvidas, volte a estes princípios antes de criar uma exceção."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "status-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "status-stable",
						children: "Estável"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Base obrigatória para todo o playtest" })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "0.1",
					title: "O que este livro é",
					lead: "Uma adaptação direta do universo de One Piece para campanhas que usam as regras fundamentais de Daggerheart."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "manifesto-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Fiel ao anime" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Povos, Frutas do Diabo, Haki, mares e conceitos pertencem à linguagem de One Piece. A campanha possui história, ilhas e personagens originais, podendo incluir referências reconhecíveis." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Outro horizonte" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Os acontecimentos do anime inspiram o tom, mas não determinam o futuro deste mundo. O mestre decide quais figuras, organizações e eventos possuem equivalentes na campanha." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Daggerheart por baixo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dados de Dualidade, Esperança, Medo, Fadiga, Pontos de Vida, Evasão, limiares, alcances e foco continuam sendo a base do jogo." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Material necessário",
					children: "Este livro pressupõe que o grupo conhece Daggerheart. Ele repete os procedimentos mais consultados e explica todas as alterações da v2, mas o Livro Básico oficial continua sendo a fonte para regras que não forem modificadas aqui."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "O que não atravessa para este mundo",
					children: "Ancestralidades, magias, criaturas e opções de Daggerheart que não existem ou não combinam com One Piece não ficam disponíveis automaticamente. O conteúdo permitido é o apresentado neste livro ou aprovado pelo mestre."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "0.2",
					title: "O pacto da campanha",
					lead: "Antes da primeira ficha, o grupo define qual parte do mar está aberta e quais exceções pertencem à história."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "charter-list",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Mar e nível inicial" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O padrão é East Blue, personagens de 1º nível e uma tripulação ainda desconhecida. One-shots e campanhas ligadas a histórias anteriores podem começar em outro mar e nível." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Povos permitidos" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O mestre apresenta as ancestralidades disponíveis. Povos de poder excepcional, como Gigantes e Lunarians, exigem autorização expressa no início da campanha." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Frutas no começo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Personagens normalmente começam sem Fruta do Diabo. Começar com uma exige justificativa na história e concordância do mestre." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Raridades futuras" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Haki do Rei, Despertar, combinação de múltiplos tipos de Haki e outros ápices não são compras comuns. Eles dependem de revelação, treinamento e Marcos aprovados pelo mestre." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Uma one-shot fora do padrão",
					children: "Uma aventura sobre veteranos defendendo uma ilha do Novo Mundo pode começar no 7º nível, com Haki já despertado e uma Fruta em jogo. Isso não altera o padrão da campanha principal; apenas muda o pacto daquela mesa."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "0.3",
					title: "Daggerheart em uma página",
					lead: "Este resumo reduz consultas durante a sessão. Quando precisar de detalhes, use o Livro Básico oficial."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-procedure",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Descreva a intenção" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Diga o que deseja alcançar e como age. Se não há risco relevante ou consequência interessante, o movimento acontece sem teste." })] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Defina o teste" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O mestre escolhe o atributo e a Dificuldade, ouvindo a abordagem do jogador. Role os dois d12 de Dualidade e some atributo, Experiências pagas e outros modificadores." })] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Leia os dois eixos" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O total define sucesso ou falha. O maior Dado de Dualidade define Esperança ou Medo. Esses resultados são independentes." })] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "04" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Mova a história" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Com Esperança, o jogador recebe 1 Esperança, até o máximo de 6. Com Medo, o mestre recebe 1 Medo e introduz consequência ou complicação adequada." })] })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "table-scroll",
					tabIndex: 0,
					"aria-label": "Tabela rolável de resultados dos Dados de Dualidade",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "result-matrix",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "matrix-corner",
								children: "Resultado"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "matrix-head hope",
								children: "Com Esperança"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "matrix-head fear",
								children: "Com Medo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "matrix-side",
								children: "Sucesso"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Consegue e ganha impulso" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A intenção acontece; receba 1 Esperança." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Consegue com consequência" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A intenção acontece; o mestre recebe 1 Medo e move a situação." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "matrix-side",
								children: "Falha"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Falha, mas encontra abertura" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A intenção não acontece; receba 1 Esperança e a ficção avança." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Falha e a situação piora" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O mestre recebe 1 Medo e apresenta uma consequência mais forte." })] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Sucesso crítico",
					children: "Quando os dois Dados de Dualidade mostram o mesmo valor, o teste é um sucesso crítico independentemente da Dificuldade. Receba 1 Esperança, limpe 1 Ponto de Fadiga e aplique os benefícios adicionais pertinentes, como o dano crítico de um ataque."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "quick-rules",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Esperança" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Comece com 2 e guarde no máximo 6. Gaste para usar Experiências, Prestar Ajuda, iniciar Testes em Dupla e ativar habilidades." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Vantagem" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Role 1d6 e some ao teste. Desvantagem rola 1d6 e subtrai. Múltiplas fontes não somam vários dados: use apenas o maior resultado aplicável." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Foco" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Não existe iniciativa fixa. O foco acompanha a ficção e deve circular entre todos. Rolar com Medo ou falhar costuma devolver o foco ao mestre." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Saúde" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Compare o dano aos limiares: dano menor marca 1 PV, maior marca 2 PV e grave marca 3 PV. Ao marcar o último PV, faça um Movimento de Morte." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Paráfrase de referência",
					children: "Esta seção preserva os números e procedimentos necessários à compatibilidade, mas não substitui as explicações completas, exceções e exemplos do Livro Básico de Daggerheart."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "0.4",
					title: "Escalas de uma grande saga",
					lead: "O nível mede crescimento mecânico; a Escala de Saga orienta reputação, destruição e o tipo de ameaça que faz sentido."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "saga-track",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nível 1" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Rookies do East Blue" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Problemas locais, primeiros rivais e reputação pequena. Frutas iniciais são exceção. Haki ainda é mistério." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Impacto: pessoa, objeto ou sala" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Níveis 2-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Tripulação em ascensão" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Grand Line, organizações regionais e primeiras recompensas importantes. Frutas podem ser encontradas; Observação e Armamento podem despertar com treinamento." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Impacto: construção ou navio pequeno" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Níveis 5-7" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Supernovas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Conflitos que alteram reinos, técnicas avançadas e entrada no Novo Mundo. Haki do Rei pode se revelar por Marco narrativo." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Impacto: navio, fortaleza ou área urbana" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Níveis 8-10" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Lendas do Novo Mundo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Choques contra forças globais. Despertar e domínio avançado de Haki tornam-se possíveis, nunca automáticos." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Impacto: cidade, frota ou ilha sob condição" })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Escala de impacto não é dano adicional",
					children: "Destruir uma parede ou partir um navio descreve o alcance da técnica na ficção. Isso não multiplica automaticamente os dados de dano contra criaturas. Cada habilidade informa quando a destruição também altera o dano."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "0.5",
					title: "A arquitetura do poder",
					lead: "Classe, Fruta e Haki compartilham o mesmo espaço de decisão para que uma fantasia poderosa continue jogável."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "power-diagram",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Classe" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Domínio Nuclear" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "nunca é substituído" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "+" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Segunda rota" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Flexível ou Fruta" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "escolha uma fonte" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "→" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hand-node",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mão ativa" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "até 5 cartas" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "domínios + Fruta + Haki" })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "law-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
							label: "Lei I",
							title: "Uma Fruta, um portador",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Enquanto o portador vive, a mesma Fruta não existe em outra pessoa. Quando ele morre, o poder renasce em outra fruta, em algum lugar definido pelo mestre." })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
							label: "Lei II",
							title: "Criatividade, não fabricação",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Jogadores não inventam uma Fruta nova durante a criação. Eles escolhem uma Fruta existente no mundo e podem descobrir aplicações criativas coerentes com seu conceito." })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
							label: "Lei III",
							title: "Haki ocupa espaço",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Técnicas de Haki são adquiridas no lugar de cartas e ocupam a mesma mão de cinco. Não há uma terceira reserva universal de Pontos de Vontade." })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
							label: "Lei IV",
							title: "Ápice é conquista",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Despertar e Haki do Rei surgem por Marcos narrativos aprovados pelo mestre. O Marco libera acesso; não concede todas as técnicas de uma vez." })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Fruta encontrada durante a campanha",
					children: "Ao consumir uma Fruta, o personagem mantém o Domínio Nuclear de sua classe e substitui o Domínio Flexível pelo domínio da Fruta. Cartas já adquiridas do domínio perdido vão para a reserva de legado e poderão ser reconstruídas conforme a regra de transição do capítulo de Frutas."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "0.6",
					title: "Leis de balanceamento",
					lead: "Toda ancestralidade, classe, carta, técnica de Haki e Fruta criada para a v2 deve passar por estes testes."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "balance-laws",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Ficção antes do bônus." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma descrição impressionante pode justificar uma ação, mas só concede vantagem, dano ou condição quando uma regra disser." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Toda exceção paga algo." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mais alcance, área, defesa ou certeza exige Fadiga, Esperança, risco, limite de uso, posição ou perda de outra opção." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Escolhas equivalentes não se acumulam livremente." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Quando duas fontes oferecem o mesmo benefício, use a melhor, salvo quando uma regra autorizar a soma." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Uma opção não resolve todas as cenas." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma técnica pode ser excelente em seu papel, mas deve deixar espaço para aliados, preparação e abordagens diferentes." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Poder cria reação no mundo." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Frutas raras, Haki evidente e destruição em grande escala atraem rivais, Governo, recompensas e consequências proporcionais." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Derrota continua a história." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Captura, separação, perda de posição, dívida e cicatriz são resultados preferíveis à morte aleatória quando combinam com a cena." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Ferimentos permanentes exigem consentimento",
					children: "Perder um membro, receber uma alteração corporal permanente ou carregar trauma definido pelo mestre só acontece com consentimento do jogador. O mestre pode oferecer isso como escolha para evitar uma consequência maior."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "0.7",
					title: "Estado das regras e correções",
					lead: "A campanha não precisa permanecer presa a uma regra quebrada apenas porque ela funcionou na sessão anterior."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "status-cards",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "stable",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Estável" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Base considerada segura para campanhas. Mudanças devem ser raras e anunciadas com antecedência." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "testing",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Playtest" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Regra funcional em avaliação. Números, custos ou texto podem mudar após observação em mesa." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "experimental",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Experimental" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ideia em validação. Use somente se o grupo aceitar maior chance de ajustes durante a campanha." })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Protocolo de correção em campanha",
					children: "Se uma regra se mostrar muito quebrada, contraditória ou sem sentido, o mestre pode suspendê-la ao fim da cena e propor uma correção antes da próxima sessão. Explique o problema, não aplique punições retroativas e permita que qualquer personagem afetado reconstrua gratuitamente as escolhas ligadas à mudança."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Uma técnica domina todos os combates",
					children: "Se uma carta neutraliza todo adversário sem risco, o grupo termina a cena atual sem apagar o que aconteceu. Antes da sessão seguinte, o mestre ajusta custo ou limite, registra a versão usada e permite ao jogador trocar a carta caso a nova versão não cumpra mais sua fantasia."
				})
			]
		})
	] });
}
function CreationChapter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chapter-opener",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Parte I · A Tripulação" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chapter-mark",
					children: "01"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Criação de",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Personagem"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "chapter-deck",
					children: "Você não escolhe um pacote pronto. Combina corpo, cultura, estilo, lugar na tripulação e ambição para criar alguém que só poderia existir na sua mesa."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "route-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ideia" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Herói" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lenda" })
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "antes-de-criar",
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.1",
					title: "Antes de abrir a ficha",
					lead: "A criação começa com uma conversa. O mestre apresenta o horizonte da campanha e os jogadores descobrem que tipo de tripulação pode navegar por ele."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead",
					children: "Não escolha ancestralidade, classe ou Fruta antes de conhecer os limites da campanha. Essas decisões não servem para reduzir a criatividade: elas garantem que todos criem personagens capazes de participar da mesma história."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "briefing-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Onde começamos?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mar, ilha, nível inicial e situação da primeira sessão." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Padrão: East Blue, nível 1." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Quem pode existir?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ancestralidades comuns, restritas e indisponíveis nesta campanha." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Povos excepcionais exigem autorização." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Como nos reunimos?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tripulação já formada, encontro durante a aventura ou convocação por uma causa comum." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Todo personagem precisa aceitar a premissa." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "04" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Quais poderes existem?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Frutas conhecidas, Haki desperto no mundo e tecnologias especiais disponíveis." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Começar com Fruta é uma exceção." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "05" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "O que buscamos?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tema da primeira saga, inimigo inicial e tipos de Sonho que a história consegue apoiar." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "O Sonho pode ser enorme; o primeiro passo deve ser jogável." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "06" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Quais são os limites?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tom, violência, assuntos indesejados e ferramentas de segurança escolhidas pelo grupo." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "A aventura nunca vale o desconforto real da mesa." })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "O briefing do mestre",
					children: "Antes da criação, o mestre deve informar: nível e mar iniciais; ancestralidades permitidas; possibilidade de começar com Fruta; conteúdo experimental autorizado; premissa da tripulação; e qualquer alteração nas regras padrão."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Aprovação não é promessa de poder futuro",
					children: "Autorizar uma ancestralidade ou conceito não garante Haki do Rei, Despertar, uma Fruta específica ou posição de destaque. Essas conquistas dependem da campanha e nunca devem ser exigidas como parte de uma ficha de 1º nível."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "campaign-note",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Registro da campanha" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Mar e nível" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "East Blue · Nível 1" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Frutas iniciais" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Não, salvo exceção de história" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Povos restritos" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Definidos pelo mestre" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Estado das regras" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Estável + Playtest aprovado" })] })
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Briefing da campanha Maré de Cinzas",
					children: "A história começa no East Blue, durante uma ocupação naval. Personagens são de 1º nível, não começam com Frutas e precisam ter um motivo para proteger ou libertar habitantes da região. Humanos, Homens-Peixe e povos do céu estão disponíveis; Gigantes e Lunarians não estão."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "conceito",
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.2",
					title: "Conceito do personagem",
					lead: "O conceito é uma frase que orienta suas escolhas sem decidir tudo antes da primeira sessão."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "concept-formula",
					"aria-label": "Fórmula para um conceito de personagem",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quem você é" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Identidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "uma origem, atitude ou imagem marcante" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "+" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Como você age" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Método" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "como enfrenta problemas ou ajuda a tripulação" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "+" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "O que o move" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Impulso" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "um desejo, conflito ou promessa" })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "concept-example",
					children: "“Uma duelista criada em uma aldeia portuária, que protege os fracos com uma lâmina herdada e procura o homem que escravizou seu povo.”"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead",
					children: "Um bom conceito cria direção, mas deixa perguntas abertas. Ele sugere opções mecânicas sem obrigar uma classe, uma Fruta ou um destino específico."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "concept-tests",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Cabe em uma frase?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Se a ideia precisa de uma página para funcionar, escolha o elemento mais importante e deixe o restante nascer em jogo." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Consegue cooperar?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O personagem precisa ter um motivo para viajar, aceitar ajuda e permanecer com a tripulação mesmo quando houver conflito." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Tem espaço para crescer?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Comece talentoso, não completo. Rivais, técnicas supremas, Haki e Despertar devem continuar sendo conquistas." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Funciona sem a recompensa?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O conceito ainda deve ser interessante se a Fruta desejada, o Haki do Rei ou um item lendário nunca aparecer." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Conceito não é classe",
					children: "“Espadachim”, “médico” ou “capitão” sozinho descreve apenas uma ferramenta ou função. Acrescente personalidade, origem e impulso: “um médico covarde que enfrenta epidemias para provar que nenhuma doença é uma sentença”."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "before-after",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Conceito fechado" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "“Sou um Lunarian com uma Logia, Haki do Rei avançado e vou me tornar o homem mais forte do mundo.”" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Exige várias recompensas raras antes da campanha começar e não deixa espaço para progressão." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "→" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "after",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Conceito jogável" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "“Sou o último sobrevivente conhecido de um povo caçado e cruzo os mares para descobrir por que minha história foi apagada.”" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Preserva a fantasia central; ancestralidade e poderes serão definidos com o mestre." })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Construindo Amaya",
					children: "Identidade: jovem de uma aldeia portuária destruída. Método: lê o ritmo dos adversários e luta com uma lâmina herdada. Impulso: libertar pessoas submetidas pelo mesmo tirano. Conceito final: “uma duelista do cais que transforma cada duelo em um passo para libertar os portos do East Blue”."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "tripulacao-inicial",
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.3",
					title: "Uma razão para embarcar",
					lead: "Antes das escolhas mecânicas, cada jogador completa estas três frases em voz alta."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "embark-prompts",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Eu embarco porque..." }), " algo no mar pode mudar minha vida ou aproximar meu Sonho."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A tripulação precisa de mim porque..." }), " ofereço uma habilidade, perspectiva ou coragem que falta aos demais."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Eu permaneço quando tudo piora porque..." }), " uma pessoa, promessa ou valor me impede de abandonar o grupo."] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Personagens solitários ainda precisam jogar em grupo",
					children: "Você pode interpretar alguém desconfiado, reservado ou relutante. Entretanto, é responsabilidade do jogador criar razões para cooperar. Um personagem que recusa permanentemente toda aventura precisa ter seu conceito revisto."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "rota",
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.4",
					title: "A rota em dez escolhas",
					lead: "Faça as escolhas na ordem abaixo na primeira vez. Jogadores experientes podem avançar e voltar conforme a ideia ganha forma."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "steps",
					children: creationSteps.map(([title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: String(index + 1).padStart(2, "0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })] })] }, title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Liberdade por combinação",
					children: "Ancestralidade, comunidade, classe e função não dependem umas das outras. Uma pessoa pode ser médica e espadachim, navegadora e inventora, ou capitã sem usar uma classe social."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "ancestralidade-criacao",
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.5",
					title: "Escolha sua Ancestralidade",
					lead: "Ancestralidade descreve o corpo, a linhagem e capacidades naturais do personagem. Ela não determina sua cultura, profissão, personalidade ou lado político."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead",
					children: "Escolha uma Ancestralidade autorizada no briefing da campanha e anote suas duas habilidades. Aparência, idade, gênero, parentesco e expressão corporal permanecem sob controle do jogador, respeitando a descrição do povo e os limites acordados pela mesa."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "identity-split",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ancestralidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "O corpo que viaja" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fisiologia, sentidos, forma de movimento, tamanho e talentos naturais representados pelas habilidades de Ancestralidade." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Exemplo: Homem-Peixe" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "≠" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Comunidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "O mundo que o formou" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Costumes, valores, educação, relações e experiências aprendidas no lugar onde o personagem cresceu." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Exemplo: Aldeia de Mar Tranquilo" })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Corpo não define cultura",
					children: "Um Homem-Peixe pode ter crescido em uma aldeia humana do East Blue; uma Humana pode ter sido criada em uma ilha do céu; um Mink pode nunca ter conhecido Zou. Escolha Ancestralidade e Comunidade separadamente."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.5.1" }), " Permissão na campanha"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead subsection-lead",
					children: "A disponibilidade não é igual em todas as histórias. O mestre classifica cada Ancestralidade antes da criação usando os quatro estados abaixo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "permission-tiers",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "open",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Livre" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pode ser escolhida sem conversa adicional porque pertence normalmente à região ou à proposta da campanha." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "talk",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Conversada" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "É possível, mas o grupo precisa definir como essa pessoa chegou ali e como o mundo reage à sua presença." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "restricted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Restrita" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Exige autorização expressa por raridade, impacto físico, informação secreta ou poder excepcional." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "closed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Indisponível" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Não pode ser escolhida nesta campanha, embora possa existir no mundo ou aparecer como personagem do mestre." })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Povos excepcionais nunca são escolha automática",
					children: "Gigantes, Lunarians e qualquer Ancestralidade capaz de alterar fortemente escala, resistência ou segredos do cenário são Restritos por padrão. O mestre pode liberá-los, adaptar suas habilidades ou mantê-los indisponíveis."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Uma pessoa rara no East Blue",
					children: "A campanha permite habitantes das ilhas do céu como opção Conversada. A jogadora explica que seu personagem caiu no Mar Azul durante uma tempestade e foi acolhido por pescadores. O mestre ganha um gancho de história sem entregar vantagens extras além das habilidades da Ancestralidade."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.5.2" }), " Características narrativas"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "narrative-traits",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Características essenciais" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Aspectos indispensáveis para a identidade do povo, como respirar debaixo d’água ou possuir asas. A descrição de cada Ancestralidade informa como funcionam." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Características livres" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Cor, proporções, marcas, dentes, pelos, barbatanas e outros detalhes podem variar livremente quando não concedem uma vantagem mecânica." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Características mecânicas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Vantagem, dano, Evasão, alcance, sentidos especiais e condições só existem quando uma habilidade ou regra declara seu efeito." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Tamanho segue a ficção",
					children: "Ser alto, pequeno, largo ou possuir membros incomuns muda o que é plausível na cena, mas não concede automaticamente mais dano, Evasão, PV ou alcance. Benefícios constantes de tamanho devem aparecer nas habilidades da Ancestralidade."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.5.3" }), " Ancestralidade Mista"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead subsection-lead",
					children: "Personagens podem descender de dois povos quando isso fizer sentido no mundo e for permitido pelo mestre. Uma Ancestralidade Mista continua possuindo somente duas habilidades."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mixed-build",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Slot A" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Traço de Origem" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha a habilidade marcada como Origem de uma das duas Ancestralidades." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "+" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Slot B" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Traço Distintivo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha a habilidade marcada como Distintiva da outra Ancestralidade." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "=" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "mixed-result",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resultado" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Duas habilidades" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nenhum poder adicional é recebido por ser uma pessoa de Ancestralidade Mista." })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "A permissão mais restritiva prevalece",
					children: "Se uma das Ancestralidades for Restrita ou Indisponível, a combinação inteira recebe o mesmo estado. Misturar linhagens não serve para contornar limites da campanha."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Filha de Humana e Homem-Peixe",
					children: "A jogadora descreve pele azul-clara, guelras discretas e cabelo semelhante a barbatanas. Escolhe o Traço de Origem de Humano e o Traço Distintivo de Homem-Peixe. Sua Comunidade será escolhida separadamente conforme o lugar onde cresceu."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Estrutura antes dos números",
					children: "As categorias Origem e Distintiva serão aplicadas a todas as Ancestralidades do capítulo de Origens. As habilidades individuais permanecem em Playtest até compararmos povos comuns e excepcionais em cenas equivalentes."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.5.4" }), " Perguntas de identidade"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "ancestry-prompts",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Qual característica do seu corpo você exibe com orgulho?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que suposição errada outras pessoas fazem sobre seu povo?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Quem lhe ensinou a compreender sua linhagem?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Você se sente parte de seu povo, distante dele ou dividido entre dois mundos?" })
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "comunidade-criacao",
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.6",
					title: "Escolha sua Comunidade",
					lead: "Comunidade descreve as pessoas, costumes e circunstâncias que ensinaram seu personagem a enxergar o mundo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead",
					children: "Escolha a cultura que mais influenciou sua formação. Ela pode ser uma ilha, um reino, um navio, uma organização, um povo itinerante ou qualquer ambiente social apresentado no capítulo de Origens e autorizado pelo mestre."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "community-definition",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Não é apenas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Onde você nasceu" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Um personagem pode ter nascido em uma ilha e sido criado em outra, ou passado a juventude viajando entre muitos portos." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Não é necessariamente" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "O seu povo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ancestralidade descreve linhagem e corpo. Uma mesma Comunidade pode formar Humanos, Minks, Homens-Peixe e pessoas mistas." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Também não é" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Sua profissão" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ser criado em um navio mercante não torna alguém automaticamente Navegador, Cozinheiro ou Capitão da tripulação." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "is-community",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Comunidade é" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "O que você aprendeu" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Valores, hábitos, contatos, maneiras de sobreviver e uma visão de mundo que continua presente em suas decisões." })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Uma habilidade sempre ativa",
					children: "Sua Comunidade concede uma habilidade própria. Ela não ocupa a mão de cinco cartas e permanece ativa, assim como suas habilidades de Ancestralidade e Subclasse."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.6.1" }), " Três marcas de formação"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead subsection-lead",
					children: "Cada Comunidade oferece adjetivos sugeridos. Escolha três deles ou escreva outros que mostrem como aquele lugar marcou seu personagem. Adjetivos orientam interpretação; não concedem bônus por conta própria."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "adjective-builder",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Como você age?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "acolhedor" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "cauteloso" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "direto" })
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "O que você valoriza?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "lealdade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "liberdade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "trabalho" })
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "O que o lugar deixou?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "esperançoso" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "desconfiado" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "teimoso" })
						] })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "As marcas de Amaya",
					children: "Para Aldeia de Mar Tranquilo, Amaya escolhe protetora, trabalhadora e teimosa. Esses termos ajudam a jogadora a decidir como ela fala e reage, mas testes continuam usando atributos, Experiências e habilidades."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.6.2" }), " Sua relação com o lugar"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead subsection-lead",
					children: "Escolha uma relação ou escreva outra. Ela muda perguntas, contatos e conflitos da história, mas não altera a habilidade mecânica da Comunidade."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "belonging-states",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pertencente" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Você aceita grande parte dos valores locais e ainda reconhece aquele lugar como lar." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Quem sempre abriria a porta para você?" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dissidente" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Você ama pessoas daquele lugar, mas rejeita uma tradição, autoridade ou injustiça importante." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Qual costume você deseja transformar?" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exilado" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Você foi expulso, fugiu ou tornou o retorno perigoso por uma escolha feita no passado." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Quem decidiu que você não poderia voltar?" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Deslocado" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Você foi criado ali sem nunca ser tratado como parte completa da comunidade." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Quem lhe ofereceu pertencimento mesmo assim?" })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Relação não é alinhamento",
					children: "Ser Dissidente não torna o personagem bondoso, nem ser Pertencente o torna obediente. A relação descreve tensão e afeto, não controla suas decisões."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.6.3" }), " Formação entre duas culturas"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead subsection-lead",
					children: "Se duas Comunidades formaram o personagem, escolha uma como Comunidade Principal e a outra como Influência. Isso preserva a história sem duplicar benefícios."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "community-mix",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Comunidade Principal" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Concede a habilidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha a habilidade e pelo menos uma marca de formação desta Comunidade." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "+" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Influência" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Amplia a identidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha até duas marcas de formação e contatos narrativos da segunda cultura." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "=" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "community-result",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personagem" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Uma habilidade" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Você não recebe a habilidade mecânica da Influência nem soma vantagens semelhantes." })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Uma história ampla não significa duas fichas",
					children: "Ter vivido em vários lugares pode justificar idiomas, contatos ou conhecimentos quando a ficção permitir, mas não concede automaticamente habilidades de várias Comunidades. Use Experiências para representar competências marcantes."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Criada no porto, formada no mar",
					children: "Uma personagem nasceu numa Aldeia de Mar Tranquilo, mas passou a adolescência em uma Frota Mercante. Escolhe Frota Mercante como Comunidade Principal, recebendo sua habilidade, e Aldeia de Mar Tranquilo como Influência, escolhendo acolhedora como uma de suas marcas."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.6.4" }), " Comunidade e profissão"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "profession-split",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Competência cotidiana" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Qualquer personagem pode cozinhar, remar, costurar velas, orientar-se ou prestar primeiros socorros quando sua história justificar e não houver pressão relevante." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Experiência" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma Experiência, como “Cresci consertando barcos +2”, representa treinamento que pode melhorar testes mediante gasto de Esperança." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Função na Tripulação" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A Função concede movimentos e autoridade narrativa próprios dentro do grupo. Ela representa responsabilidade assumida, não apenas conhecimento casual." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "O Combatente que cozinha",
					children: "Um Combatente pode preparar boas refeições porque aprendeu em casa. Ele só precisa da Função Cozinheiro se quiser receber as habilidades específicas de alimentação, provisões e cuidado moral da tripulação."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.6.5" }), " Perguntas de Comunidade"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "community-prompts",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que costume você pratica mesmo longe de casa?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Quem representa o melhor daquela comunidade para você?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que injustiça ou erro de seu povo você se recusa a repetir?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Qual cheiro, música ou comida faz você se sentir em casa?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "O que você levaria de volta se retornasse hoje?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Quem acredita que você abandonou suas raízes?" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Comunidades devem abrir cenas",
					children: "Uma boa habilidade de Comunidade cria informação, confiança, preparação ou apoio social. Ela não deve substituir uma classe, conceder bônus universal de combate ou resolver automaticamente toda interação com NPCs."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "classe-criacao",
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.7",
					title: "Escolha sua Classe",
					lead: "Classe define como seu personagem enfrenta perigos e quais ferramentas mecânicas desenvolverá ao longo da campanha."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead",
					children: "Escolha a Classe que melhor representa o modo como você deseja agir quando a situação fica incerta. Ela não determina sua profissão, personalidade, posto no navio ou arma favorita."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "class-grants",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Base" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Evasão e PV" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Os valores iniciais que definem defesa e resistência do personagem." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Identidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Habilidades de Classe" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma habilidade exclusiva e uma Habilidade de Esperança que custa 3 Esperanças." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Crescimento" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Dois Domínios" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Um Domínio Nuclear e um Domínio Flexível determinam as cartas disponíveis." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Estilo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Subclasse" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma especialização que começa pela Fundação e cresce durante a campanha." })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Classe é ferramenta, não identidade completa",
					children: "Duas pessoas da mesma Classe podem ter Ancestralidades, Comunidades, Funções, Sonhos, armas e maneiras de agir completamente diferentes."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.7.1" }), " Nove maneiras de enfrentar o perigo"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "class-catalog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Precisão e resposta" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Duelista" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Controla o ritmo do confronto, cria rivalidades e transforma defesa em oportunidade." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Força e impacto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Demolidor" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Rompe defesas, desloca ameaças e causa impacto físico em inimigos e cenário." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alcance e preparo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Atirador" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Explora posição, munição e leitura do campo para atingir alvos decisivos." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Corpo e técnica" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Artista Marcial" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Combina movimentos, posturas e estilos de luta treinados até o limite humano." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Furtividade e oportunidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Infiltrador" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Entra onde não deveria, reúne segredos e ataca quando ninguém está preparado." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ferramentas e adaptação" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Inventor" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Constrói soluções, modifica equipamentos e transforma preparação em vantagem." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coordenação e controle" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Estrategista" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Lê conflitos, posiciona aliados e cria oportunidades para toda a tripulação." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Presença e convicção" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Orador" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Move multidões, sustenta aliados e enfrenta adversários através da própria voz." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Proteção e resistência" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Guardião" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Interrompe ameaças, absorve pressão e mantém companheiros de pé." })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Demolidor é um nome provisório",
					children: "A classe antes chamada Combatente foi renomeada para não se confundir com a Função de tripulação Combatente. Seu espaço mecânico é força bruta e destruição; o Artista Marcial continua sendo técnica corporal."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.7.2" }), " Classe não é Função"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "class-role-examples",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Uma Médica Duelista" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Usa precisão e leitura do adversário em combate, mas assume a Função Médica e cuida da saúde da tripulação." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Um Cozinheiro Demolidor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Resolve confrontos com força esmagadora, enquanto sua Função transforma provisões e refeições em apoio coletivo." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Uma Capitã Infiltradora" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Lidera a tripulação por decisão narrativa, mesmo que sua Classe favoreça segredos, mobilidade e ataques oportunos." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Capitão não é uma Classe obrigatória",
					children: "Postos e responsabilidades surgem da história e das Funções. Qualquer Classe pode ser Capitão, Imediato, Médico, Navegador, Cozinheiro ou assumir outra posição acordada pelo grupo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.7.3" }), " Domínio Nuclear e Flexível"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "domain-architecture",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "nuclear",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nuclear" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "A promessa da Classe" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Representa a identidade que deve permanecer reconhecível em todas as versões daquela Classe." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Nunca é substituído por uma Fruta." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "+" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Flexível" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "A segunda direção" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Amplia abordagens e diferencia caminhos possíveis sem apagar a identidade principal." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "É substituído pelo domínio da Fruta." })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "domain-equations",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Sem Fruta: Nuclear + Flexível" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Com Fruta: Nuclear + Fruta" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Uma Fruta não concede um terceiro Domínio",
					children: "Ao consumir uma Fruta, o personagem não soma seu domínio aos dois da Classe. Ele mantém o Nuclear e substitui o Flexível, preservando duas fontes principais de cartas."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Escolha duas cartas no 1º nível",
					children: "Veja as cartas de 1º nível dos dois Domínios disponíveis e escolha duas. Elas podem pertencer a Domínios diferentes ou ao mesmo Domínio. Todas contam para a mão ativa de até cinco cartas."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.7.4" }), " Escolha sua Subclasse"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead subsection-lead",
					children: "A Subclasse refina a fantasia da Classe. No 1º nível, receba sua carta de Fundação. Especialização e Maestria são conquistadas depois por opções de avanço permitidas pelo patamar."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "subclass-progress",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Início" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Fundação" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Estabelece o estilo, recurso ou movimento central da Subclasse." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Recebida no 1º nível" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "→" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Evolução" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Especialização" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Aprofunda a Fundação ou apresenta uma nova aplicação mais poderosa." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Escolha de avanço posterior" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "→" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ápice" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Maestria" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Representa a expressão mais impressionante daquele caminho." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Escolha de avanço de alto patamar" })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Cartas de Subclasse não ocupam a mão",
					children: "Fundação, Especialização e Maestria ficam sempre ativas e não contam para o limite de cinco cartas de Domínio, Fruta e Haki."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Trocar de caminho exige transformação",
					children: "Subclasse não é trocada entre sessões como uma carta. Uma mudança precisa de Marco narrativo, treinamento ou reconstrução autorizada pelo mestre. Se uma regra de Playtest mudar, a reconstrução relacionada é gratuita."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.7.5" }), " Perguntas para decidir"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "class-prompts",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que tipo de momento você quer protagonizar em combate?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Como sua Classe ainda ajuda quando ninguém está lutando?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que fraqueza você aceita para depender da tripulação?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Qual imagem, técnica ou atitude torna seu estilo reconhecível?" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Amaya escolhe Duelista",
					children: "Amaya quer observar adversários, responder a erros e transformar confrontos pessoais em cenas decisivas. Escolhe Duelista e a Subclasse Espadachim. Seu Domínio Nuclear é Lâmina e o Flexível é Graça; no 1º nível, escolhe Nome da Lâmina e Passo Teatral."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Multiclasse ainda não está liberada",
					children: "A regra oficial de Multiclasse interage com Domínios de Fruta e Haki. Até o capítulo avançado definir esses limites, personagens da v2 não podem usar Multiclasse como opção de avanço."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "funcao-criacao",
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.8",
					title: "Escolha sua Função na Tripulação",
					lead: "Função descreve a responsabilidade que seu personagem assume para manter o grupo unido, preparado e capaz de cruzar o mar."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead",
					children: "Escolha uma Função Principal e escreva uma Especialidade. A Função não muda seus Domínios, não concede cartas e não determina como você luta. Ela permanece ativa como parte da identidade coletiva da tripulação."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "function-anatomy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Permissão" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Competência de Bordo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Realize tarefas profissionais seguras e rotineiras sem teste quando houver tempo, ferramentas e condições adequadas." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Contribuição" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Movimento de Tripulação" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Um efeito limitado que cria preparação, informação, recuperação ou oportunidade para o grupo." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Identidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Especialidade" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma frase livre que mostra sua abordagem, como Médico de Venenos ou Navegadora de Ilhas Celestes." })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Funções não ocupam a mão",
					children: "Competência de Bordo e Movimento de Tripulação ficam sempre ativos. Eles não contam para o limite de cinco cartas de Domínio, Fruta e Haki."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Uma camada leve, não uma segunda Classe",
					children: "Funções não aumentam diretamente dano, Evasão, limiares ou Proficiência; não concedem ataques adicionais nem um novo conjunto de cartas."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.8.1" }), " Quatorze postos iniciais"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "function-catalog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Liderança" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Capitão" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Declara objetivos compartilhados e mantém a tripulação avançando na mesma direção." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coordenação" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Imediato" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Reorganiza o grupo, distribui tarefas e sustenta a tripulação após complicações." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prontidão" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Combatente" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Inspeciona armas, defesas e preparação para os perigos do próximo confronto." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alimento" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Cozinheiro" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Administra refeições, provisões e o cuidado cotidiano que recupera o moral." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saúde" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Médico" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Diagnostica, estabiliza e acompanha ferimentos, doenças, venenos e recuperação." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rotas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Navegador" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Lê clima, correntes e mapas para escolher como a tripulação atravessa o perigo." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alerta" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Vigia" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Observa o horizonte, identifica aproximações e mantém consciência das ameaças." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Estrutura" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Carpinteiro" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Conserva casco, mastros, mecanismos e reparos essenciais do navio." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Condução" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Timoneiro" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Controla posição, velocidade e manobras quando o mar ou a batalha pressionam." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Espírito" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Músico" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Transforma apresentações e tradições em esperança compartilhada." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "História" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Arqueólogo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Interpreta ruínas, registros, símbolos e segredos deixados por povos antigos." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recursos" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Intendente" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Organiza carga, dinheiro, compras, suprimentos e aquilo que foi guardado a bordo." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Máquinas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Engenheiro" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mantém dispositivos, improvisa ferramentas e resolve problemas técnicos." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Negociação" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Diplomata" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Cria oportunidades de diálogo, representa interesses e administra relações." })
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Os movimentos ainda serão calibrados",
					children: "A identidade e o espaço narrativo das quatorze Funções estão definidos. Frequência, alvos e recuperação serão testados juntos para impedir produção excessiva de Esperança, PV e Fadiga."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.8.2" }), " Escolha uma Especialidade"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reading-lead subsection-lead",
					children: "Complete o nome da Função com uma frase curta. A Especialidade restringe e personaliza a competência; ela não aumenta números automaticamente."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "specialty-examples",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Combatente · Duelista de Convés" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cozinheira · Festas Populares" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Médico · Venenos Tropicais" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Navegadora · Rotas Celestes" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Carpinteiro · Navios de Guerra" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Diplomata · Reinos Rebeldes" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Quando a Especialidade importa",
					children: "Um Médico de Venenos reconhece substâncias comuns da sua área sem teste em condições seguras. Sob pressão ou diante de um veneno desconhecido, ele ainda faz um teste; uma Experiência adequada pode melhorar a rolagem."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.8.3" }), " Tarefas sem o especialista"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absence-rules",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Qualquer pessoa pode tentar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A ausência de uma Função nunca proíbe ações plausíveis. Alguém pode cozinhar, cuidar de um ferimento ou segurar o leme." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Pressão pede teste" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sem competência adequada, tarefas arriscadas, complexas ou urgentes podem exigir teste, ferramentas e consequências maiores." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "O Movimento não é copiado" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Substituir um posto temporariamente não concede o Movimento de Tripulação daquela Função." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Uma tripulação incompleta ainda navega",
					children: "Não é obrigatório preencher todos os postos, nem ter Capitão formal. Funções ausentes criam decisões, alianças e oportunidades de evolução; não devem impedir automaticamente a campanha."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "O Combatente prepara o jantar",
					children: "Amaya pode cozinhar uma refeição porque aprendeu em sua aldeia. Ela não recebe o Movimento de Tripulação do Cozinheiro, mas também não precisa fazer teste se a refeição for simples e houver tempo seguro."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.8.4" }), " Posto não controla jogadores"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "authority-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Capitão" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Propõe direção e representa a tripulação quando o grupo aceita essa autoridade." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Imediato" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Coordena tarefas e assume responsabilidades combinadas com os demais." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Todo jogador" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mantém controle total sobre as ações, emoções e decisões do próprio personagem." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Hierarquia é um acordo de ficção",
					children: "Capitão e Imediato não podem ordenar ações a outro personagem, cancelar decisões de jogadores ou usar seu posto como controle social automático. Conflitos importantes são conversados pela mesa."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.8.5" }), " Duplicatas e aprendizado"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "function-growth",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Funções repetidas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Duas pessoas podem ocupar a mesma Função. Cada uma escolhe Especialidade própria, mas efeitos idênticos não se acumulam automaticamente." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Segunda competência" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Aprenda tarefas de outro posto através de uma Experiência, treinamento ou acontecimentos da campanha sem receber seu Movimento." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Segunda Função completa" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Não está disponível durante a criação. Um futuro avanço de Tripulação poderá liberar outra Função sem competir com níveis de Classe." })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Limite de recuperação por Funções",
					children: "Durante o mesmo repouso, uma personagem só pode receber uma recuperação adicional de PV e uma de Fadiga provenientes de Funções, independentemente de quantos Médicos ou Cozinheiros participem."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "subsection-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.8.6" }), " Perguntas de bordo"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "function-prompts",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Quem lhe ensinou esta responsabilidade?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que parte do trabalho você sempre deixa para depois?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Qual companheiro mais respeita sua competência?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que ferramenta, ritual ou hábito identifica você no posto?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que erro profissional você tem medo de repetir?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Por que a tripulação confia esse trabalho a você?" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Amaya, Combatente",
					children: "Amaya escolhe Combatente e a Especialidade Duelista de Convés. Ela mantém armas organizadas e reconhece falhas de preparação. Isso não muda sua Classe Duelista nem concede bônus de dano: mostra o que ela faz pela tripulação entre confrontos."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "poder",
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "1.9",
					title: "A escolha de poder",
					lead: "Fruta e Haki ampliam o personagem, mas não criam uma ficha paralela."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "choice-table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sem Fruta" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use o Domínio Nuclear e o Domínio Flexível de sua classe." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Nuclear + Flexível" })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Com Fruta" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mantenha o Domínio Nuclear e substitua o Flexível pelo domínio da Fruta." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Nuclear + Fruta" })
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "custo",
					title: "Uma mão, todas as técnicas",
					children: "Técnicas de Haki ocupam a mesma mão de cinco cartas e são adquiridas no lugar de uma carta de domínio. Não existe uma reserva separada de Pontos de Vontade."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "exemplo",
					title: "Amaya encontra uma Fruta",
					children: "Como Duelista, Amaya normalmente usa Lâmina + Graça. Se consumir uma Fruta permitida, passa a usar Lâmina + o domínio daquela Fruta. Ela não mantém Graça gratuitamente."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "checklist",
			className: "book-section ruled-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				number: "1.10",
				title: "Checklist antes de zarpar"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "checklist",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Minha ideia cabe em uma frase clara." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Minhas escolhas contam partes diferentes da identidade." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Se tenho uma Fruta, substituí o Domínio Flexível." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Minha Função ajuda a tripulação fora do combate." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Meu Sonho possui um verbo, um motivo e um limite." })
				]
			})]
		})
	] });
}
function OriginsChapter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chapter-opener compact-opener",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Parte I · A Tripulação" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chapter-mark",
					children: "02"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Origens" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "chapter-deck",
					children: "Ancestralidade descreve possibilidades do corpo. Comunidade descreve valores aprendidos. Nenhuma delas decide sua profissão ou destino."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "2.1",
					title: "Ancestralidade: Humano",
					lead: "Adaptáveis, ambiciosos e presentes em todos os mares."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "two-up",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
						label: "Traço de Origem",
						title: "Ambição Inabalável",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma vez por sessão, quando falhar em uma ação diretamente ligada ao seu Sonho, marque 1 Ponto de Fadiga para rolar novamente seu Dado de Esperança e usar o novo resultado." })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
						label: "Traço Distintivo",
						title: "Muitos Caminhos",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Durante um repouso longo, escolha uma Experiência. Até o próximo repouso longo, aplique-a também a uma situação relacionada definida pelo grupo." })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					title: "Ancestralidade Mista",
					children: "Escolha um Traço de Origem de uma Ancestralidade e um Traço Distintivo de outra. Aparência, parentesco e identidade continuam livres."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "2.2",
					title: "Comunidade: Aldeia de Mar Tranquilo",
					lead: "Você cresceu onde todo rosto tinha um nome e o horizonte parecia distante — até deixar de parecer."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
					label: "Habilidade de comunidade",
					title: "Gente como a Gente",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma vez por sessão, ao tratar uma pessoa comum com respeito e pedir ajuda que não a coloque em perigo imediato, receba vantagem no teste para conquistar sua confiança." })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "prompt-list",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Perguntas de histórico" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Quem mostrou que existia um mundo além do horizonte?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Que promessa você fez antes de partir?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Por que algumas pessoas temem seu retorno?" })
					]
				})
			]
		})
	] });
}
function ClassesChapter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chapter-opener class-opener",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Parte I · A Tripulação" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chapter-mark",
					children: "03"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Duelista" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: "“Cada movimento revela uma intenção.”" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "seal-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lâmina", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Nuclear" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Graça", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Flexível" })] })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "3.1",
					title: "Visão da classe",
					lead: "Duelistas controlam o ritmo do confronto, desafiam adversários e transformam defesa em oportunidade."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stat-strip",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Evasão inicial" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "11" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "PV iniciais" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "5" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Papel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Precisão" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Complexidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Média" })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
					label: "Habilidade de classe",
					title: "Ritmo do Duelo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Quando obtiver sucesso em um ataque contra um adversário em alcance Corpo a Corpo, torne-o seu Rival até escolher outro. Você recebe +1 em Evasão contra ataques de seu Rival." })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
					label: "Habilidade de Esperança · 3 pontos",
					title: "O Próximo Movimento é Meu",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha seu Rival. Até o fim da cena, na primeira vez em que ele errar um ataque contra você, limpe 1 Ponto de Fadiga e faça imediatamente um ataque contra ele. Depois, esta habilidade termina." })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section ruled-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					number: "3.2",
					title: "Caminhos do Duelista"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "two-up",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
						label: "Subclasse · técnica",
						title: "Espadachim",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Lâmina Eleita." }), " Escolha uma arma de lâmina e dê a ela nome, história ou propósito. Uma vez por cena, ao obter sucesso com Esperança usando-a, mova o alvo até alcance Próximo ou limpe 1 Ponto de Fadiga."] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
						label: "Subclasse · movimento",
						title: "Dançarino de Lâminas",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fluxo de Aço." }), " Após obter sucesso em um ataque, mova-se até alcance Próximo. Se terminar longe de todos os adversários, receba +1 em Evasão até sofrer dano ou atacar novamente."] })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
					tone: "playtest",
					title: "Atenção ao espadachim",
					children: "A v2 dedica uma classe completa ao duelo e um domínio à técnica com armas. Estilos com múltiplas lâminas, iaijutsu e cortes à distância entrarão como caminhos e cartas — não como bônus automáticos."
				})
			]
		})
	] });
}
function CrewChapter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chapter-opener compact-opener",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Parte I · A Tripulação" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chapter-mark",
					children: "04"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Vida em",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Tripulação"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "chapter-deck",
					children: "Classe responde como você enfrenta o perigo. Função responde por que seus companheiros precisam de você a bordo."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				number: "4.1",
				title: "Função: Combatente",
				lead: "Qualquer classe pode ocupar esta função."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "two-up",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
					label: "Competência de bordo",
					title: "Prontidão",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Inspecione, organize e faça manutenção cotidiana de armas e equipamento defensivo sem teste quando houver ferramentas e tempo seguros." })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
					label: "Movimento de tripulação",
					title: "Inspeção de Combate",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Durante um repouso, pergunte ao mestre por uma falha, risco ou necessidade de manutenção relevante aos próximos perigos. Receba uma resposta honesta." })
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section dream-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				number: "4.2",
				title: "Sonhos",
				lead: "Escreva seu Sonho com um verbo: encontrar, libertar, criar, mapear, provar ou tornar-se."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "dream-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Carta de Sonho" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Apostar no Sonho" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma vez por sessão, quando uma ação ligada ao seu Sonho falhar ou for resolvida com Medo, aceite uma consequência significativa. Depois que ela entrar na ficção, receba 1 Esperança e marque 1 Progresso." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "3 progressos = novo Marco narrativo" })
					] })
				]
			})]
		})
	] });
}
function DomainsChapter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "chapter-opener compact-opener",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Parte II · Poderes do Mar" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "chapter-mark",
				children: "05"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
				"Domínios e",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"Técnicas"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "chapter-deck",
				children: "Toda técnica extraordinária disputa atenção, espaço na mão e escolhas de avanço. Poder sem decisão não entra na v2."
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "book-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				number: "5.1",
				title: "A mão de cartas",
				lead: "No 1º nível, escolha duas cartas entre seus dois domínios. O custo de troca aparece no círculo ↻ de cada carta."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
				title: "Nuclear + segunda rota",
				children: "Toda classe possui um Domínio Nuclear. O segundo é o Flexível da classe ou o domínio de uma Fruta. Haki entra por aquisição e ocupa a mesma mão."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DomainCards, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleBlock, {
				tone: "playtest",
				title: "Primeiro baralho de teste",
				children: "Estas seis cartas seguem a arquitetura da v2, mas seus números ainda serão comparados com cartas oficiais durante as rodadas de combate."
			})
		]
	})] });
}
function ReferenceChapter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chapter-opener compact-opener",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Apêndices" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chapter-mark",
					children: "R"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Referência",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Rápida"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "chapter-deck",
					children: "Leve esta seção para a mesa quando quiser consultar a base sem reler os capítulos."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				number: "R.1",
				title: sampleCharacter.name,
				lead: sampleCharacter.pitch
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "character-sheet",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Conceito de 1º nível" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
						sampleCharacter.className,
						" · ",
						sampleCharacter.subclass
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Sonho" }), sampleCharacter.dream] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "tag-row",
						children: sampleCharacter.experiences.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: item }, item))
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Ancestralidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.ancestry })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Comunidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.community })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Função" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.role })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Domínios" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.domains.join(" + ") })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Cartas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.cards.join(" · ") })] })
				] })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "book-section ruled-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				number: "R.2",
				title: "Vocabulário da v2"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "glossary",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Domínio Nuclear" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "A identidade mecânica que nunca é removida da classe." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Domínio Flexível" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "A segunda rota padrão, substituída quando o personagem possui uma Fruta." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Função" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Profissão e responsabilidade dentro da tripulação; não determina combate." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Sonho" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Ambição de longo prazo que cria marcos e consequências narrativas." })] })
				]
			})]
		})
	] });
}
function BookApp() {
	const [activeId, setActiveId] = (0, import_react.useState)("sumario");
	const [dark, setDark] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("opdh-theme");
		const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches;
		setDark(saved ? saved === "dark" : preferred);
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.theme = dark ? "dark" : "light";
		localStorage.setItem("opdh-theme", dark ? "dark" : "light");
	}, [dark]);
	const active = chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];
	const filtered = (0, import_react.useMemo)(() => chapters.filter((chapter) => `${chapter.title} ${chapter.description}`.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR"))), [query]);
	const openChapter = (id) => {
		setActiveId(id);
		setMenuOpen(false);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const activeIndex = chapters.findIndex((chapter) => chapter.id === active.id);
	const previous = chapters[activeIndex - 1];
	const next = chapters[activeIndex + 1];
	let content;
	if (active.id === "sumario") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, { onOpen: openChapter });
	else if (active.id === "fundamentos") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FoundationsChapter, {});
	else if (active.id === "criacao") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreationChapter, {});
	else if (active.id === "origens") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OriginsChapter, {});
	else if (active.id === "classes") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClassesChapter, {});
	else if (active.id === "tripulacao") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrewChapter, {});
	else if (active.id === "dominios") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DomainsChapter, {});
	else if (active.id === "referencia") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceChapter, {});
	else content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComingSoon, { chapter: active });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "manual-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "menu-button",
						onClick: () => setMenuOpen(true),
						"aria-label": "Abrir sumário",
						children: "☰"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "top-brand",
						onClick: () => openChapter("sumario"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "OP·DH" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Manual Náutico" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "current-chapter",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: active.part }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
							active.number,
							" · ",
							active.title
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "top-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setDark((value) => !value),
							"aria-label": "Alternar tema",
							children: dark ? "☀" : "◐"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => window.print(),
							"aria-label": "Imprimir capítulo",
							children: "▣"
						})]
					})
				]
			}),
			menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "backdrop",
				onClick: () => setMenuOpen(false),
				"aria-label": "Fechar sumário"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `chapter-rail ${menuOpen ? "open" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rail-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => openChapter("sumario"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "OP·DH" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Livro v2 · Playtest" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rail-close",
							onClick: () => setMenuOpen(false),
							children: "×"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "search",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⌕" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "Buscar capítulos"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Capítulos do livro",
						children: filtered.map((chapter) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: chapter.id === active.id ? "active" : "",
							onClick: () => openChapter(chapter.id),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: chapter.number }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [chapter.short, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: chapter.part })] }),
								chapter.status === "Em construção" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
							]
						}, chapter.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rail-legend",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " capítulo em construção"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => window.print(),
							children: "▣ Imprimir capítulo"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "book-stage",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "paper-page",
					children: [content, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "page-turn",
						"aria-label": "Navegação entre capítulos",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => openChapter(previous.id),
								children: [
									"← ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Anterior" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: previous.title })
								]
							}) : null }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: active.number }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => openChapter(next.id),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Próximo" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: next.title }),
									" →"
								]
							}) : null })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "site-note",
					children: "One Piece Daggerheart · material homebrew não oficial · v2 em playtest"
				})]
			})
		]
	});
}
//#endregion
export { BookApp as default };
