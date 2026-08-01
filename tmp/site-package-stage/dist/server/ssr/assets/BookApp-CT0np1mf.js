import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/book-data.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var navigation = [
	{
		id: "inicio",
		label: "Visão geral",
		group: "Comece aqui"
	},
	{
		id: "criacao",
		label: "Criação em 10 passos",
		group: "Comece aqui"
	},
	{
		id: "humano",
		label: "Ancestralidade: Humano",
		group: "Opções piloto"
	},
	{
		id: "mar-tranquilo",
		label: "Comunidade: Mar Tranquilo",
		group: "Opções piloto"
	},
	{
		id: "duelista",
		label: "Classe: Duelista",
		group: "Opções piloto"
	},
	{
		id: "subclasses",
		label: "Subclasses",
		group: "Opções piloto"
	},
	{
		id: "combatente",
		label: "Função: Combatente",
		group: "Tripulação"
	},
	{
		id: "sonhos",
		label: "Sonhos",
		group: "Tripulação"
	},
	{
		id: "cartas",
		label: "Cartas de 1º nível",
		group: "Regras jogáveis"
	},
	{
		id: "exemplo",
		label: "Personagem pronto",
		group: "Regras jogáveis"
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
		text: "Dê um nome à sua arma e conte por que ela importa. Uma vez por sessão, ao agir de acordo com esse vínculo, você pode usar uma Experiência adequada sem gastar Esperança.",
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
		text: "Após obter sucesso com Esperança em um teste de ação, mova-se até alcance Próximo sem fazer um teste adicional e descreva como você toma o centro da cena.",
		tags: ["movimento", "esperança"]
	},
	{
		domain: "Graça",
		level: 1,
		name: "Leia a Sala",
		type: "Talento",
		swap: 0,
		text: "Ao observar uma reunião por alguns instantes, faça um teste de Instinto. Em um sucesso, pergunte quem possui mais influência, quem está desconfortável ou o que poderia mudar o clima do lugar.",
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
function Icon({ name }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		children: {
			search: "⌕",
			sun: "☼",
			moon: "◐",
			print: "▣",
			menu: "☰",
			close: "×"
		}[name]
	});
}
function Callout({ tone = "ink", title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: `callout callout-${tone}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children })]
	});
}
function RuleCard({ eyebrow, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rule-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: eyebrow }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children })
		]
	});
}
function BookApp() {
	const [dark, setDark] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem("opdh-theme");
		const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches;
		setDark(stored ? stored === "dark" : preferred);
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			setProgress(max > 0 ? Math.min(100, window.scrollY / max * 100) : 0);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.theme = dark ? "dark" : "light";
		localStorage.setItem("opdh-theme", dark ? "dark" : "light");
	}, [dark]);
	const filteredNavigation = (0, import_react.useMemo)(() => {
		const normalized = query.trim().toLocaleLowerCase("pt-BR");
		return normalized ? navigation.filter((item) => item.label.toLocaleLowerCase("pt-BR").includes(normalized)) : navigation;
	}, [query]);
	const groupedNavigation = (0, import_react.useMemo)(() => {
		return filteredNavigation.reduce((groups, item) => {
			(groups[item.group] ||= []).push(item);
			return groups;
		}, {});
	}, [filteredNavigation]);
	const navigate = () => setMenuOpen(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "site-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "reading-progress",
				style: { width: `${progress}%` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mobile-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-button",
						onClick: () => setMenuOpen(true),
						"aria-label": "Abrir índice",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "menu" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#inicio",
						className: "mobile-brand",
						children: ["OP·DH ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Livro v2" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-button",
						onClick: () => setDark((value) => !value),
						"aria-label": "Alternar tema",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: dark ? "sun" : "moon" })
					})
				]
			}),
			menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "menu-backdrop",
				"aria-label": "Fechar índice",
				onClick: () => setMenuOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `sidebar ${menuOpen ? "sidebar-open" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "brand-block",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "sidebar-close",
								onClick: () => setMenuOpen(false),
								"aria-label": "Fechar índice",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#inicio",
								onClick: navigate,
								className: "brand-mark",
								children: [
									"OP",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									"DH"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "One Piece para Daggerheart" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Livro v2 — Playtest" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "search-box",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "search" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "Buscar no índice",
							"aria-label": "Buscar no índice"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Índice do livro",
						children: [Object.entries(groupedNavigation).map(([group, items]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "nav-group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: group }), items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `#${item.id}`,
								onClick: navigate,
								children: item.label
							}, item.id))]
						}, group)), filteredNavigation.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "empty-search",
							children: "Nenhuma seção encontrada."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setDark((value) => !value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: dark ? "sun" : "moon" }),
								" ",
								dark ? "Tema claro" : "Tema escuro"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => window.print(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "print" }), " Imprimir livro"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "inicio",
					className: "hero section-anchor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-kicker",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Versão 0.1" }), " Primeiro recorte jogável"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "chapter-number",
							children: "Capítulo piloto"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"Crie a lenda que",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "o mar ainda não conhece." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-lead",
							children: "Uma fundação digital para campanhas de aventura pirata, construída sobre Daggerheart e preparada para crescer sem perder consistência."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#criacao",
								className: "primary-action",
								children: "Começar a criação"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#duelista",
								className: "text-action",
								children: ["Conhecer o Duelista ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "edition-strip",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Dois domínios" }), "Sem poder gratuito"] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Função livre" }), "Profissão não é classe"] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sonho vivo" }), "Ambição dentro da história"] })] })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "content-section intro-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "overline",
						children: "A promessa da v2"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Liberdade por combinação,",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"não por excesso."
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lead-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Seu corpo, sua cultura, seu estilo de combate, sua profissão na tripulação e seu grande sonho são escolhas independentes. Isso permite criar um médico espadachim, uma navegadora inventora ou um capitão que luta com os próprios punhos." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Frutas do Diabo substituem um domínio. Haki substitui cartas. Toda fantasia extraordinária tem espaço — e também um custo legível." })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "criacao",
					className: "content-section section-anchor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "section-heading",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Criação de personagem" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"Dez escolhas.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Uma identidade."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Este fluxo será a espinha dorsal do capítulo de criação." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "creation-steps",
							children: creationSteps.map(([title, description], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })] })] }, title))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Callout, {
							title: "Regra de ouro",
							tone: "gold",
							children: "Se duas escolhas concedem a mesma vantagem, elas não se acumulam automaticamente. Escolha a melhor fonte ou siga a regra específica."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "humano",
					className: "content-section section-anchor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "option-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ancestralidade piloto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Humano" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "status-pill",
								children: "Playtest"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "option-intro",
							children: "Humanos são definidos menos por um corpo singular e mais pela capacidade de ocupar qualquer canto do mundo, perseguindo ambições que parecem impossíveis até para seus aliados."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "two-column-cards",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
								eyebrow: "Habilidade de ancestralidade",
								title: "Ambição Inabalável",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma vez por sessão, quando falhar em uma ação diretamente ligada ao seu Sonho, você pode marcar 1 Ponto de Fadiga para rolar novamente seu Dado de Esperança e usar o novo resultado." })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
								eyebrow: "Habilidade de ancestralidade",
								title: "Muitos Caminhos",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Durante um repouso longo, escolha uma de suas Experiências. Até o próximo repouso longo, ela também pode ser aplicada a uma situação relacionada que o grupo definir." })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Callout, {
							title: "Ancestralidade Mista",
							children: "Escolha a primeira habilidade de uma ancestralidade e a segunda de outra. Aparência e história continuam completamente livres."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "mar-tranquilo",
					className: "content-section section-anchor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "option-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Comunidade piloto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Aldeia de Mar Tranquilo" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "status-pill",
								children: "Playtest"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "option-intro",
							children: "Você cresceu onde todo rosto tinha um nome, os problemas eram compartilhados e o horizonte parecia distante demais — até o dia em que deixou de parecer."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "community-layout",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
								eyebrow: "Habilidade de comunidade",
								title: "Gente como a Gente",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma vez por sessão, ao tratar uma pessoa comum com respeito e pedir ajuda que não a coloque em perigo imediato, receba vantagem no teste feito para conquistar sua confiança." })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "word-bank",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Adjetivos sugeridos" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: [
									"acolhedor",
									"curioso",
									"trabalhador",
									"protetor",
									"teimoso",
									"esperançoso"
								].map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: word }, word)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "questions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Perguntas de histórico" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Quem lhe mostrou que existia um mundo além do horizonte?" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Que promessa você fez antes de partir?" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Por que algumas pessoas da aldeia temem seu retorno?" })
							] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "duelista",
					className: "content-section class-section section-anchor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "class-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Classe piloto" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Duelista" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "“Cada movimento revela uma intenção.”" })
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "domain-seals",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lâmina", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Nuclear" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Graça", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Flexível" })] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "option-intro",
							children: "Duelistas controlam o ritmo de um confronto. Eles desafiam adversários, transformam defesa em oportunidade e fazem da postura uma linguagem tão afiada quanto sua arma."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Evasão inicial" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "11" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PV iniciais" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "5" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Papel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Precisão" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Complexidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Média" })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "feature-stack",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
								eyebrow: "Habilidade de classe",
								title: "Ritmo do Duelo",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Quando obtiver sucesso em um ataque contra um adversário em alcance Corpo a Corpo, você pode torná-lo seu Rival até escolher outro. Você recebe +1 em Evasão contra ataques de seu Rival. Esse bônus respeita o limite de acumulação da v2." })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
								eyebrow: "Habilidade de Esperança · 3 pontos",
								title: "O Próximo Movimento é Meu",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha seu Rival. Até o fim da cena, a primeira vez que ele errar um ataque contra você, limpe 1 Ponto de Fadiga e faça imediatamente um ataque contra ele. Depois disso, esta habilidade termina." })
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "subclasses",
					className: "content-section section-anchor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Subclasses do Duelista" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Duas formas de",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"dominar o confronto."
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "subclass-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Especialização técnica" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Espadachim" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Lâmina Eleita" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha uma arma de lâmina e dê a ela nome, história ou propósito. Uma vez por cena, ao obter sucesso com Esperança em um ataque com ela, escolha: mover o alvo até alcance Próximo ou limpar 1 Ponto de Fadiga." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#cartas",
								children: "Ver cartas recomendadas →"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Movimento e presença" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Dançarino de Lâminas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fluxo de Aço" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Após obter sucesso em um ataque, você pode se mover até alcance Próximo sem teste. Se terminar esse movimento fora do alcance Corpo a Corpo de todos os adversários, receba +1 em Evasão até sofrer dano ou fazer outro ataque." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#cartas",
								children: "Ver cartas recomendadas →"
							})
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "combatente",
					className: "content-section section-anchor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "option-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Função na Tripulação" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Combatente" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "status-pill status-blue",
								children: "Fora da classe"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "option-intro",
							children: "Você mantém o grupo preparado para confrontos e entende armas, defesas, terreno e disciplina de combate. Qualquer classe pode ocupar esta função."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "two-column-cards",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
								eyebrow: "Competência de Bordo",
								title: "Prontidão",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Você pode inspecionar, organizar e realizar manutenção cotidiana de armas e equipamento defensivo sem teste quando tiver ferramentas e tempo seguros." })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleCard, {
								eyebrow: "Movimento de Tripulação",
								title: "Inspeção de Combate",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Durante um repouso, examine a preparação do grupo. Pergunte ao mestre por uma falha, risco ou necessidade de manutenção relevante aos próximos perigos e receba uma resposta honesta." })
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "sonhos",
					className: "content-section dream-section section-anchor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "overline",
							children: "O coração da jornada"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Sonhos mudam",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"o rumo do mundo."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escreva seu Sonho com um verbo: encontrar, libertar, criar, mapear, provar ou tornar-se. Depois defina por que ele importa e qual preço você se recusa a pagar." })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "dream-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Carta de Sonho" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Apostar no Sonho" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma vez por sessão, quando uma ação diretamente ligada ao seu Sonho falhar ou for resolvida com Medo, aceite uma consequência significativa. Depois que ela entrar na ficção, receba 1 Ponto de Esperança e marque 1 Progresso." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dream-progress",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "3 progressos = novo Marco narrativo" })
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "cartas",
					className: "content-section section-anchor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "section-heading",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Domínios · 1º nível" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"Seis cartas para",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"o primeiro playtest."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Escolha duas. Um usuário de Fruta escolheria entre Lâmina e o domínio da Fruta." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "domain-filters",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "blade",
								children: "Lâmina · 3"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grace",
								children: "Graça · 3"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "domain-card-grid",
							children: domainCards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: `domain-card domain-${card.domain === "Lâmina" ? "blade" : "grace"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "card-top",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: card.level }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: card.domain }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: card.name })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: card.swap })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: card.text }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: card.type }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: card.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: tag }, tag)) })] })
								]
							}, card.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Callout, {
							title: "Texto de playtest",
							tone: "red",
							children: "Estas cartas já seguem a arquitetura da v2, mas seus números ainda serão comparados com cartas oficiais antes da publicação definitiva."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "exemplo",
					className: "content-section section-anchor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "section-heading",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Personagem pronto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: sampleCharacter.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sampleCharacter.pitch })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "character-sheet",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "character-main",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Conceito de 1º nível" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
									sampleCharacter.className,
									" · ",
									sampleCharacter.subclass
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sonho" }), sampleCharacter.dream] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "experience-list",
									children: sampleCharacter.experiences.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: item }, item))
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Ancestralidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.ancestry })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Comunidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.community })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Função" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.role })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Domínios" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.domains.join(" + ") })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Cartas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sampleCharacter.cards.join(" · ") })] })
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "book-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "One Piece Daggerheart" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Livro v2 · Material homebrew não oficial" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#inicio",
						children: "Voltar ao início ↑"
					})]
				})
			] })
		]
	});
}
//#endregion
export { BookApp as default };
