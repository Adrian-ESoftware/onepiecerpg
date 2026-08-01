from pathlib import Path
from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "documents"
OUT.mkdir(parents=True, exist_ok=True)
TARGET = OUT / "Arquitetura_de_Criacao_de_Personagens_One_Piece_Daggerheart_v0.1.docx"

NAVY, BLUE, RED, GOLD = "152A46", "265D85", "A73030", "B38324"
INK, MUTED, LIGHT, WHITE = "202833", "5F6873", "F3F5F7", "FFFFFF"
PALE_BLUE, PALE_GOLD, PALE_RED = "EAF1F6", "F7F0DF", "F7E9E8"


def run_style(run, size=None, bold=None, italic=None, color=INK, font="Calibri"):
    run.font.name = font
    rpr = run._element.get_or_add_rPr()
    rpr.rFonts.set(qn("w:ascii"), font)
    rpr.rFonts.set(qn("w:hAnsi"), font)
    run.font.color.rgb = RGBColor.from_string(color)
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic
    return run


def shade(cell, fill):
    tcpr = cell._tc.get_or_add_tcPr()
    node = tcpr.find(qn("w:shd"))
    if node is None:
        node = OxmlElement("w:shd")
        tcpr.append(node)
    node.set(qn("w:fill"), fill)


def cell_margins(cell, top=80, start=120, bottom=80, end=120):
    tcpr = cell._tc.get_or_add_tcPr()
    mar = tcpr.first_child_found_in("w:tcMar")
    if mar is None:
        mar = OxmlElement("w:tcMar")
        tcpr.append(mar)
    for side, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = mar.find(qn(f"w:{side}"))
        if node is None:
            node = OxmlElement(f"w:{side}")
            mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def table_geometry(table, widths):
    assert sum(widths) == 9360
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    tblpr = table._tbl.tblPr
    tblw = tblpr.find(qn("w:tblW"))
    if tblw is None:
        tblw = OxmlElement("w:tblW")
        tblpr.append(tblw)
    tblw.set(qn("w:w"), "9360")
    tblw.set(qn("w:type"), "dxa")
    ind = tblpr.find(qn("w:tblInd"))
    if ind is None:
        ind = OxmlElement("w:tblInd")
        tblpr.append(ind)
    ind.set(qn("w:w"), "120")
    ind.set(qn("w:type"), "dxa")
    grid = table._tbl.tblGrid
    for child in list(grid):
        grid.remove(child)
    for width in widths:
        col = OxmlElement("w:gridCol")
        col.set(qn("w:w"), str(width))
        grid.append(col)
    for row in table.rows:
        for idx, cell in enumerate(row.cells):
            tcpr = cell._tc.get_or_add_tcPr()
            tcw = tcpr.find(qn("w:tcW"))
            if tcw is None:
                tcw = OxmlElement("w:tcW")
                tcpr.append(tcw)
            tcw.set(qn("w:w"), str(widths[idx]))
            tcw.set(qn("w:type"), "dxa")
            cell_margins(cell)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER


def repeat_header(row):
    trpr = row._tr.get_or_add_trPr()
    node = OxmlElement("w:tblHeader")
    node.set(qn("w:val"), "true")
    trpr.append(node)


def add_table(doc, headers, rows, widths):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = "Table Grid"
    repeat_header(table.rows[0])
    for idx, header in enumerate(headers):
        shade(table.rows[0].cells[idx], NAVY)
        run_style(table.rows[0].cells[idx].paragraphs[0].add_run(header), size=9, bold=True, color=WHITE)
    for ridx, row in enumerate(rows):
        cells = table.add_row().cells
        for idx, value in enumerate(row):
            if ridx % 2:
                shade(cells[idx], LIGHT)
            run_style(cells[idx].paragraphs[0].add_run(str(value)), size=9.2)
    table_geometry(table, widths)
    doc.add_paragraph().paragraph_format.space_after = Pt(0)
    return table


def add_heading(doc, text, level=1):
    p = doc.add_paragraph(style=f"Heading {level}")
    run_style(p.add_run(text), bold=True, color=NAVY if level == 1 else BLUE if level == 2 else RED)
    return p


def add_para(doc, text="", lead=None, align=None):
    p = doc.add_paragraph()
    if align is not None:
        p.alignment = align
    if lead and text.startswith(lead):
        run_style(p.add_run(lead), bold=True)
        run_style(p.add_run(text[len(lead):]))
    else:
        run_style(p.add_run(text))
    return p


def bullets(doc, items, level=0):
    style = "List Bullet" if level == 0 else "List Bullet 2"
    for item in items:
        p = doc.add_paragraph(style=style)
        run_style(p.add_run(item))


def numbers(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Number")
        run_style(p.add_run(item))


def callout(doc, label, text, kind="blue"):
    fill, accent = {"blue": (PALE_BLUE, BLUE), "gold": (PALE_GOLD, GOLD), "red": (PALE_RED, RED)}[kind]
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.18)
    p.paragraph_format.right_indent = Inches(0.08)
    p.paragraph_format.space_before = Pt(5)
    p.paragraph_format.space_after = Pt(9)
    ppr = p._p.get_or_add_pPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    ppr.append(shd)
    pbdr = OxmlElement("w:pBdr")
    left = OxmlElement("w:left")
    left.set(qn("w:val"), "single")
    left.set(qn("w:sz"), "18")
    left.set(qn("w:space"), "8")
    left.set(qn("w:color"), accent)
    pbdr.append(left)
    ppr.append(pbdr)
    run_style(p.add_run(label + " "), bold=True, color=accent)
    run_style(p.add_run(text))


def page_number(paragraph):
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run = paragraph.add_run("Página ")
    run_style(run, size=8.5, color=MUTED)
    begin = OxmlElement("w:fldChar")
    begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    end = OxmlElement("w:fldChar")
    end.set(qn("w:fldCharType"), "end")
    run._r.extend((begin, instr, end))


doc = Document()
section = doc.sections[0]
section.page_width, section.page_height = Inches(8.5), Inches(11)
section.top_margin = section.bottom_margin = Inches(1)
section.left_margin = section.right_margin = Inches(1)
section.header_distance = section.footer_distance = Inches(0.492)

normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
normal._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
normal.font.size = Pt(11)
normal.font.color.rgb = RGBColor.from_string(INK)
normal.paragraph_format.space_after = Pt(6)
normal.paragraph_format.line_spacing = 1.25
for name, size, before, after, color in (
    ("Heading 1", 16, 18, 10, NAVY),
    ("Heading 2", 13, 14, 7, BLUE),
    ("Heading 3", 12, 10, 5, RED),
):
    style = doc.styles[name]
    style.font.name = "Calibri"
    style._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    style._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    style.font.size = Pt(size)
    style.font.bold = True
    style.font.color.rgb = RGBColor.from_string(color)
    style.paragraph_format.space_before = Pt(before)
    style.paragraph_format.space_after = Pt(after)
    style.paragraph_format.keep_with_next = True
for name in ("List Bullet", "List Number", "List Bullet 2"):
    style = doc.styles[name]
    style.font.name = "Calibri"
    style.font.size = Pt(11)
    style.paragraph_format.space_after = Pt(4)
    style.paragraph_format.line_spacing = 1.25
doc.styles["List Bullet"].paragraph_format.left_indent = Inches(0.375)
doc.styles["List Bullet"].paragraph_format.first_line_indent = Inches(-0.188)
doc.styles["List Number"].paragraph_format.left_indent = Inches(0.375)
doc.styles["List Number"].paragraph_format.first_line_indent = Inches(-0.188)
doc.styles["List Bullet 2"].paragraph_format.left_indent = Inches(0.65)
doc.styles["List Bullet 2"].paragraph_format.first_line_indent = Inches(-0.188)

header = section.header.paragraphs[0]
run_style(header.add_run("ONE PIECE DAGGERHEART  |  ARQUITETURA DE PERSONAGEM"), size=8.2, bold=True, color=MUTED)
page_number(section.footer.paragraphs[0])

# Editorial cover
p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(70)
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run_style(p.add_run("LIVRO V2  •  FUNDAÇÃO DE PERSONAGENS"), size=11, bold=True, color=GOLD)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(12)
p.paragraph_format.space_after = Pt(8)
run_style(p.add_run("Arquitetura de\nCriação de Personagens"), size=28, bold=True, color=NAVY)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(30)
run_style(p.add_run("Liberdade para criar qualquer tripulante sem inflar o poder"), size=14, color=BLUE)
callout(doc, "Decisão central.", "Corpo, cultura, modo de agir, especialização, profissão no navio, sonho e poderes são escolhas independentes. A combinação cria o personagem; nenhuma camada precisa carregar toda a identidade.", "gold")
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(95)
run_style(p.add_run("Versão 0.1  •  Documento de pré-produção  •  17 de julho de 2026"), size=9.5, bold=True, color=MUTED)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run_style(p.add_run("Complemento à Constituição de Design e Balanceamento v0.1"), size=8.5, italic=True, color=MUTED)
doc.add_page_break()

add_heading(doc, "Como usar este documento", 1)
add_para(doc, "Este arquivo define o processo de criação da v2 e o elenco inicial de opções. As estruturas marcadas como REGRA-BASE já podem orientar a escrita do livro. Nomes de classes, subclasses e habilidades apresentados como PROVISÓRIOS ainda passarão por comparação com cartas oficiais e playtest antes de se tornarem texto para jogadores.")
callout(doc, "Objetivo de liberdade.", "Dois personagens podem ter a mesma profissão e jogar de formas completamente diferentes; dois personagens da mesma classe podem ocupar funções diferentes no bando. A ficha deve permitir conceitos inspirados no cenário sem exigir cópia de personagens existentes.", "blue")

add_heading(doc, "1. As nove camadas do personagem", 1)
add_table(doc, ["Camada", "Responde a", "Peso mecânico"], [
    ("Conceito", "Quem quero interpretar?", "Direção ficcional, sem bônus próprio."),
    ("Ancestralidade", "Que corpo e capacidades naturais possuo?", "Duas habilidades, como no núcleo."),
    ("Comunidade", "Onde e com quais valores fui criado?", "Uma habilidade cultural."),
    ("Classe", "Como enfrento perigos e desafios?", "Estrutura principal, Esperança e dois domínios."),
    ("Subclasse", "Qual é meu estilo especializado?", "Fundamental, especialização e maestria."),
    ("Função", "O que faço pela tripulação?", "Permissão de bordo + movimento leve."),
    ("Domínios", "Quais técnicas desenvolvo?", "Cartas, mão, reserva e Custo de troca."),
    ("Poder", "Tenho Fruta ou Haki?", "Substitui domínio ou cartas; nunca é camada grátis."),
    ("Sonho", "Por que continuo navegando?", "Gatilho dramático limitado e marcos narrativos."),
], [1750, 3650, 3960])

add_heading(doc, "2. Processo de criação", 1)
numbers(doc, [
    "Escreva o conceito em uma frase, sem usar nomes de personagens canônicos.",
    "Escolha uma Ancestralidade ou aplique Ancestralidade Mista.",
    "Escolha uma Comunidade e descreva sua relação com ela.",
    "Escolha uma Classe e uma Subclasse.",
    "Decida se começa sem Fruta ou com uma Fruta permitida pela campanha.",
    "Determine seus dois domínios: Nuclear + Flexível, ou Nuclear + Fruta.",
    "Escolha as cartas iniciais conforme as regras de Daggerheart.",
    "Escolha uma Função na Tripulação e uma especialidade dessa função.",
    "Escreva seu Sonho e seu primeiro Marco do Sonho.",
    "Crie Experiências e Vínculos; finalize equipamento e aparência.",
])
add_heading(doc, "2.1 Teste do conceito", 2)
bullets(doc, [
    "A ancestralidade explica o corpo, não a personalidade.",
    "A comunidade explica influências, não determina moralidade ou facção atual.",
    "A classe explica a abordagem diante de conflito, não o emprego no navio.",
    "A função explica contribuição cotidiana, não concede um segundo kit de combate.",
    "Fruta e Haki ampliam escolhas, mas consomem o mesmo orçamento de cartas e domínios.",
])

add_heading(doc, "3. Ancestralidades", 1)
callout(doc, "REGRA-BASE.", "Cada ancestralidade possui exatamente duas habilidades. Tamanho, raridade e importância no mundo não aumentam esse orçamento. Características corporais concedem permissões ficcionais, mas dano, Evasão, resistência e ações adicionais só existem quando o texto diz.", "red")
add_heading(doc, "3.1 Regras universais de corpo", 2)
bullets(doc, [
    "Tamanho não altera automaticamente dano, Evasão, alcance ou limiares. Ele muda o que é possível na ficção e também cria restrições de espaço, cobertura e equipamento.",
    "Respirar ou mover-se na água não remove perigos de correnteza, pressão, distância ou falta de apoio.",
    "Asas não concedem voo de combate irrestrito no 1º nível. Planar, reduzir queda ou alcançar posição próxima são efeitos apropriados para habilidades iniciais.",
    "Braços, pernas, pescoço ou sentidos incomuns ampliam permissões; não fornecem ataques extras sem habilidade específica.",
    "Corpos artificiais, próteses e modificações podem ser aparência, equipamento ou cartas. Não exigem ancestralidade separada se não mudarem o orçamento natural.",
])
add_heading(doc, "3.2 Ancestralidade Mista", 2)
add_para(doc, "Preserve a regra oficial: escolha a primeira habilidade de uma ancestralidade e a segunda habilidade de outra. Se houver mais de duas linhagens, as demais aparecem na aparência e na história. Combinações são revisadas apenas quando duas habilidades criam um acúmulo proibido pela Constituição.")
add_heading(doc, "3.3 Elenco inicial", 2)
ancestries = [
    ("Humano", "Adaptação, ambição e variedade", "Padrão"),
    ("Homem-Peixe", "Força aquática, sentidos e técnicas na água", "Padrão"),
    ("Tritão ou Sereia", "Mobilidade marítima, voz e relação com criaturas do mar", "Padrão"),
    ("Mink", "Sentidos animais, agilidade e descarga elétrica limitada", "Padrão"),
    ("Gigante", "Escala corporal, alcance ficcional e presença", "Escala especial"),
    ("Tontatta", "Tamanho diminuto, velocidade e força surpreendente", "Escala especial"),
    ("Povo do Céu", "Leitura do céu, dials e mobilidade aérea limitada", "Padrão"),
    ("Braços-Longos", "Alcance corporal, ritmo e manipulação", "Padrão"),
    ("Pernas-Longas", "Passada, salto e combate com pernas", "Padrão"),
    ("Pescoço-de-Cobra", "Alcance sensorial, postura e observação", "Padrão"),
    ("Três-Olhos", "Percepção, memória e potencial de leitura rara", "Padrão"),
    ("Animal Consciente", "Forma animal, sentidos e adaptação social", "Padrão"),
    ("Oni", "Presença, resistência e herança marcial", "Raro, mesmo orçamento"),
    ("Bucaneiro", "Constituição, memória cultural e determinação", "Raro, mesmo orçamento"),
    ("Lunariano", "Fogo, resistência ou mobilidade; nunca todos ao mesmo tempo", "Raro, mesmo orçamento"),
]
add_table(doc, ["Ancestralidade", "Direção das habilidades", "Categoria"], ancestries, [2200, 5000, 2160])
add_heading(doc, "3.4 Opções de campanha", 2)
add_para(doc, "Serafim não entra no elenco padrão inicial. É uma Origem de Campanha para histórias em que personagens artificiais fazem parte da premissa. Sua combinação de linhagem, tecnologia e poderes deve substituir escolhas existentes, nunca acrescentar um pacote completo sobre ancestralidade, classe e Fruta.")

add_heading(doc, "4. Comunidades", 1)
add_para(doc, "Comunidade representa a cultura ou o ambiente de criação, seguindo o papel do livro básico. Ela não precisa ser o lugar onde o personagem vive hoje e não determina lealdade política. Cada comunidade concede uma habilidade, seis adjetivos sugeridos e três perguntas de histórico na versão final.")
callout(doc, "Limite de design.", "Habilidades de comunidade criam contatos, informação, preparação, linguagem social ou resistência contextual. Elas não concedem aumento permanente de dano, Evasão ou Proficiência.", "gold")
communities = [
    ("Aldeia de Mar Tranquilo", "Vizinhança, trabalho comum, reputação e proteção mútua."),
    ("Povo do Convés", "Vida a bordo, nós, manutenção cotidiana e leitura do mar."),
    ("Sobrevivente da Grand Line", "Adaptação a fenômenos impossíveis e prudência diante do desconhecido."),
    ("Ilha Celeste", "Clima, correntes aéreas, dials e costumes acima das nuvens."),
    ("Cidadão de Reino", "Leis, instituições, festivais, burocracia e dever público."),
    ("Reino em Guerra", "Escassez, deslocamento, improviso e proteção de civis."),
    ("Alta Sociedade", "Etiqueta, riqueza, influência e leitura de hierarquias."),
    ("Submundo", "Mercado ilegal, códigos, rumores, dívidas e identidades falsas."),
    ("Governo Mundial", "Protocolos, arquivos, cadeia de comando e acesso institucional."),
    ("Revolucionária", "Redes clandestinas, refúgios, propaganda e solidariedade."),
    ("Nômade dos Mares", "Rotas, línguas, trocas e capacidade de recomeçar."),
    ("Tradição Isolada", "Disciplina, ofício antigo, tabu e conhecimento preservado."),
]
add_table(doc, ["Comunidade", "Território narrativo"], communities, [2700, 6660])
add_heading(doc, "4.1 Relação com a comunidade", 2)
add_para(doc, "Depois de escolher, declare se o personagem é Integrado, Exilado, Emissário ou Dissidente. Essa relação muda contatos e perguntas de histórico, mas não a habilidade recebida. Assim, dois personagens da mesma ilha podem ter valores opostos sem exigir comunidades diferentes.")

add_heading(doc, "5. Classes e subclasses", 1)
callout(doc, "REGRA-BASE.", "Classe é a maneira como o personagem altera uma cena perigosa. Profissão, cargo e sonho ficam fora dela. A v2 começa com nove classes amplas, cada uma com Domínio Nuclear, Domínio Flexível e duas subclasses mecânicas.", "red")
classes = [
    ("Vanguarda", "Pressão frontal, armas e impacto", "Lâmina", "Falange", "Devastador / Mestre de Armas"),
    ("Guardião", "Proteção, interceptação e resistência", "Valor", "Falange", "Guarda-Costas / Muralha"),
    ("Duelista", "Precisão, postura, resposta e duelo", "Lâmina", "Graça", "Espadachim / Dançarino de Lâminas"),
    ("Lutador", "Corpo a corpo, movimento e improviso", "Falange", "Valor", "Artista Marcial / Brigão"),
    ("Atirador", "Distância, preparação e pontos fracos", "Precisão", "Viagem", "Atirador de Elite / Artilheiro"),
    ("Especialista", "Ferramentas, análise e soluções técnicas", "Engenhosidade", "Meia-Noite", "Criador / Analista"),
    ("Estrategista", "Coordenação, moral e controle do ritmo", "Companheirismo", "Graça", "Inspirador / Tático"),
    ("Explorador", "Travessia, ambiente e descoberta", "Viagem", "Engenhosidade", "Desbravador / Condutor"),
    ("Infiltrador", "Furtividade, engano e oportunidade", "Meia-Noite", "Precisão", "Espião / Trapaceiro"),
]
add_table(doc, ["Classe", "Promessa", "Nuclear", "Flexível", "Subclasses provisórias"], classes, [1500, 2700, 1250, 1250, 2660])
add_heading(doc, "5.1 Espadachins em mais de uma rota", 2)
bullets(doc, [
    "Vanguarda + Mestre de Armas representa golpes pesados, múltiplas armas e domínio ofensivo.",
    "Duelista + Espadachim representa precisão, postura, contra-ataque e evolução de uma lâmina escolhida.",
    "Lutador pode usar lâminas curtas ou estilos híbridos sem se tornar inferior por não pertencer à subclasse Espadachim.",
    "Haki de Armamento aprimora qualquer rota, mas nenhuma depende dele para funcionar.",
])
add_heading(doc, "5.2 Contrato de cada classe", 2)
bullets(doc, [
    "Uma Habilidade de Classe que funciona no 1º nível e escala sem nova moeda exclusiva, salvo marcador tátil simples e indispensável.",
    "Uma Habilidade de Esperança com custo oficial de 3 Pontos de Esperança e efeito comparável às classes do livro básico.",
    "Evasão e PV iniciais escolhidos por função defensiva, não por favoritismo temático.",
    "Duas subclasses que mudam decisões, não apenas o dado de dano.",
    "Utilidade fora de combate suficiente para participar, sem substituir Comunidade, Função ou Experiências.",
])

add_heading(doc, "6. Funções na Tripulação", 1)
add_para(doc, "Função é uma nova camada leve. Ela descreve responsabilidade, autoridade e contribuição cotidiana. Não ocupa domínio, não concede cartas e não impede duplicatas. Uma tripulação pode ter dois médicos ou nenhum capitão formal.")
add_heading(doc, "6.1 Estrutura", 2)
bullets(doc, [
    "Competência de Bordo: permissão narrativa para executar tarefas profissionais sem teste quando forem seguras e rotineiras.",
    "Movimento de Tripulação: efeito limitado, normalmente uma vez por sessão, por repouso longo ou por jornada.",
    "Especialidade: frase livre que restringe e personaliza a função, como Cozinheiro de Combate, Médico de Venenos ou Navegador de Ilhas Celestes.",
    "Funções não aumentam dano, Evasão, limiares ou Proficiência e não concedem ação ofensiva adicional.",
])
functions = [
    ("Capitão", "Declare um objetivo compartilhado; uma vez por sessão, ajude um aliado que o avance sem gastar Esperança."),
    ("Imediato", "Uma vez por sessão, ao reorganizar o grupo após uma complicação, um aliado limpa 1 Ponto de Fadiga."),
    ("Combatente", "Durante um repouso, inspecione armas e defesas; identifique uma falha, risco ou necessidade de manutenção."),
    ("Cozinheiro", "Após preparar uma refeição em um repouso longo, um aliado adicional limpa 1 Ponto de Fadiga."),
    ("Médico", "Após tratar o grupo em um repouso longo, um aliado adicional limpa 1 Ponto de Vida."),
    ("Navegador", "Uma vez por jornada, pergunte pela rota mais segura, rápida ou discreta; o mestre revela o custo verdadeiro."),
    ("Vigia", "Uma vez por sessão, pergunte qual ameaça visível ou aproximando-se é mais imediata; receba uma resposta honesta."),
    ("Carpinteiro", "Uma vez por repouso, repare uma avaria comum de navio ou equipamento se tiver ferramentas e materiais plausíveis."),
    ("Timoneiro", "Uma vez por jornada, após sucesso ao conduzir o navio, reduza uma consequência de posição ou colisão."),
    ("Músico", "Uma vez por sessão, após uma apresentação compartilhada, um aliado que participou recebe 1 Ponto de Esperança."),
    ("Arqueólogo", "Uma vez por sessão em um local antigo, pergunte o que ele protegia, escondia ou celebrava; receba uma pista."),
    ("Intendente", "Uma vez por sessão, produza um item comum que poderia ter sido estocado; explique quando o adquiriu."),
    ("Engenheiro", "Uma vez por sessão, improvise um dispositivo para conceder vantagem a um teste; depois ele quebra ou exige reparo."),
    ("Diplomata", "Uma vez por sessão, estabeleça uma breve oportunidade de diálogo com quem ainda puder ser convencido a ouvir."),
]
add_table(doc, ["Função", "Movimento de Tripulação — versão de playtest"], functions, [2050, 7310])
callout(doc, "HIPÓTESE DE PLAYTEST.", "Os movimentos acima têm intenção e potência aprovadas, mas a frequência exata poderá mudar. Médico, Cozinheiro, Músico e Capitão devem ser testados juntos para evitar geração excessiva de recursos.", "gold")

add_heading(doc, "7. Sonhos", 1)
add_para(doc, "Todo personagem escreve um Sonho grande o bastante para sustentar uma campanha e específico o bastante para orientar escolhas. O Sonho não concede uma árvore de poderes; ele coloca a ambição no centro da história.")
add_heading(doc, "7.1 Carta de Sonho", 2)
bullets(doc, [
    "Sonho: uma frase começando com um verbo, como encontrar, provar, libertar, criar, mapear ou tornar-se.",
    "Por quê: quem ou o que torna esse sonho indispensável?",
    "Preço recusado: o que você não aceitará sacrificar para alcançá-lo?",
    "Marco atual: uma conquista concreta que aproxima o sonho.",
    "Três espaços de Progresso do Sonho.",
])
add_heading(doc, "7.2 Apostar no Sonho", 2)
callout(doc, "REGRA DE PLAYTEST.", "Uma vez por sessão, quando uma ação ligada diretamente ao seu Sonho falhar ou for resolvida com Medo, você pode aceitar uma consequência significativa proposta pelo mestre. Depois que a consequência entrar na ficção, receba 1 Ponto de Esperança e marque 1 Progresso do Sonho.", "blue")
add_para(doc, "Ao preencher três espaços, o grupo confirma um Marco do Sonho. Apague os espaços, escreva o próximo Marco e escolha uma recompensa narrativa: novo contato, pista, acesso, reconhecimento ou mudança de uma Experiência. O Marco não concede nível, atributo, carta ou bônus permanente extra.")
add_heading(doc, "7.3 Exemplos de Sonho", 2)
bullets(doc, [
    "Mapear todas as rotas impossíveis do mundo.",
    "Criar uma cura acessível para toda doença conhecida.",
    "Tornar-se o maior espadachim de sua era.",
    "Encontrar a verdade apagada da história.",
    "Construir um navio capaz de alcançar qualquer mar.",
    "Libertar a ilha que fui obrigado a abandonar.",
])

add_heading(doc, "8. Experiências, Vínculos e reputação", 1)
add_para(doc, "Experiências continuam sendo a principal ferramenta para conhecimentos e competências livres. Função não substitui Experiência: um Médico pode ter “Cirurgião de Campo +2”, enquanto outro possui “Venenos da Grand Line +2”. O bônus é gasto com Esperança conforme o livro básico.")
add_heading(doc, "8.1 Vínculos de tripulação", 2)
bullets(doc, [
    "Crie ao menos um Vínculo com outro personagem e um com a tripulação como conjunto.",
    "Pergunte quem conhece seu Sonho, quem discorda do seu método e quem você protegeria mesmo contra a vontade dele.",
    "Cargo não cria autoridade automática sobre outro jogador. Capitão é uma relação aceita pela mesa, não controle de personagem.",
])
add_heading(doc, "8.2 Reputação", 2)
add_para(doc, "Cartazes, títulos e fama devem funcionar como estado da campanha, não como bônus numérico permanente. A reputação abre portas, cria medo e atrai problemas. Quando uma identidade for reconhecida, o mestre oferece tanto uma oportunidade quanto uma complicação coerente.")

add_heading(doc, "9. Frutas do Diabo e Haki na criação", 1)
add_heading(doc, "9.1 Personagem com Fruta", 2)
bullets(doc, [
    "Mantém o Domínio Nuclear da classe e substitui o Domínio Flexível pelo domínio específico da Fruta.",
    "Escolhe ao menos uma carta de 1º nível da Fruta entre as duas cartas iniciais.",
    "Recebe a Fundação da Fruta com permissões e fraquezas, sem efeito de combate gratuito adicional.",
    "Não pode recuperar o Domínio Flexível por Função, Comunidade, multiclasse ou ancestralidade rara.",
])
add_heading(doc, "9.2 Haki", 2)
bullets(doc, [
    "Não é escolhido mecanicamente no 1º nível; pode existir como prenúncio na descrição.",
    "A partir dos níveis permitidos, uma Técnica de Haki é adquirida no lugar da carta de domínio gratuita.",
    "Técnicas ocupam mão e reserva e usam Custo de troca.",
    "Haki do Conquistador exige marco e consentimento, mas ainda paga o mesmo custo de carta.",
])

add_heading(doc, "10. Conversão das classes da v1", 1)
add_para(doc, "As ideias das classes atuais não serão descartadas. Elas serão separadas entre Classe, Subclasse, Função e Experiência para permitir novas combinações.")
conversion = [
    ("Capitão", "Função Capitão", "Estrategista/Inspirador quando liderança for o estilo mecânico."),
    ("Cozinheiro", "Função Cozinheiro", "Qualquer classe; Lutador é apenas uma possibilidade."),
    ("Médico", "Função Médico", "Especialista/Analista ou qualquer classe com Experiência médica."),
    ("Inventor", "Função Engenheiro", "Especialista/Criador quando invenções dominarem a abordagem."),
    ("Navegador", "Função Navegador", "Explorador/Condutor quando clima e travessia forem centrais."),
    ("Artista", "Função Músico", "Estrategista/Inspirador, Infiltrador ou outra classe."),
    ("Acadêmico", "Função Arqueólogo", "Especialista/Analista ou Explorador/Desbravador."),
    ("Atirador", "Função Vigia opcional", "Permanece Classe Atirador por definir abordagem de conflito."),
]
add_table(doc, ["Elemento da v1", "Nova função", "Destino mecânico"], conversion, [1900, 2200, 5260])
callout(doc, "Resultado.", "O jogador escolhe ser Cozinheiro sem precisar lutar como Sanji, Médico sem precisar ser curandeiro de combate e Capitão sem ser obrigado a usar liderança como sua classe.", "gold")

add_heading(doc, "11. Exemplos de combinação", 1)
examples = [
    ("Espadachim errante", "Humano + Tradição Isolada + Duelista/Espadachim + Combatente + Lâmina/Graça + Haki futuro"),
    ("Cozinheira revolucionária", "Mink + Revolucionária + Infiltrador/Trapaceiro + Cozinheiro + Meia-Noite/Precisão"),
    ("Médico monstruoso", "Animal Consciente + Reino em Guerra + Guardião/Guarda-Costas + Médico + Valor + domínio Zoan"),
    ("Navegadora climática", "Povo do Céu + Nômade dos Mares + Especialista/Criador + Navegador + Engenhosidade/Meia-Noite"),
    ("Capitão de força bruta", "Oni + Submundo + Vanguarda/Devastador + Capitão + Lâmina/Falange"),
    ("Arqueóloga aventureira", "Três-Olhos + Alta Sociedade dissidente + Explorador/Desbravador + Arqueólogo + Viagem/Engenhosidade"),
]
add_table(doc, ["Conceito", "Combinação possível"], examples, [2500, 6860])

add_heading(doc, "12. Guardrails de liberdade", 1)
bullets(doc, [
    "Nenhuma camada pode ser obrigatória para representar uma personalidade. Ser corajoso não exige classe específica; ser inteligente não exige Especialista.",
    "Descrição pode ser livre, desde que não conceda efeito mecânico oculto. Uma espada pode parecer absurda sem causar mais dano por isso.",
    "Profissões podem duplicar. A tripulação não precisa preencher uma lista ideal de cargos.",
    "Raridade ficcional não justifica orçamento maior.",
    "Toda construção deve ter ao menos uma contribuição fora de combate e uma fraqueza ou situação em que outro tripulante brilhe.",
    "Nenhuma combinação de origem concede terceiro domínio, sexta carta ativa ou ação ofensiva gratuita.",
])

add_heading(doc, "13. Ordem de produção", 1)
numbers(doc, [
    "Validar as nove classes, seus Domínios Nucleares/Flexíveis e as dezoito subclasses provisórias.",
    "Escrever as quinze ancestralidades com duas habilidades cada e testar combinações mistas.",
    "Escrever as doze comunidades com habilidade, adjetivos e perguntas.",
    "Testar as quatorze Funções em uma campanha curta de viagem.",
    "Testar Sonhos por três sessões para medir geração de Esperança e frequência de consequências.",
    "Integrar quatro Frutas piloto e o primeiro conjunto de Haki.",
    "Converter personagens da v1 e oferecer retreinamento após duas sessões.",
])
add_heading(doc, "13.1 Próximo arquivo recomendado", 2)
callout(doc, "Matriz de Classes v0.1.", "O próximo documento deve escrever a ficha-base das nove classes: Evasão, PV, Habilidade de Esperança, Habilidade de Classe, itens, perguntas de origem e cartas fundamentais das dezoito subclasses. Espadachim será o primeiro benchmark completo.", "blue")

add_heading(doc, "14. Base documental", 1)
bullets(doc, [
    "Daggerheart — Livro Básico em português: criação de personagem, Ancestralidade Mista (p. 71), Comunidades (pp. 72–81), Classes, Domínios e progressão.",
    "Daggerheart Homebrew Kit v1.0: princípios de flexibilidade, carga cognitiva, construção de domínios e neutralidade de classe.",
    "One Piece Daggerheart — main.pdf v1: elenco atual de ancestralidades, classes, domínios, armas, Haki e Frutas do Diabo.",
    "Constituição de Design e Balanceamento v0.1: regra de dois domínios, Frutas como domínio, Haki integrado, limites de acumulação e protocolo de playtest.",
])
add_para(doc, "Nota editorial: One Piece e Daggerheart pertencem aos seus respectivos titulares. Este material é um desenvolvimento homebrew não oficial.", align=WD_ALIGN_PARAGRAPH.CENTER)

for table in doc.tables:
    for row in table.rows:
        trpr = row._tr.get_or_add_trPr()
        trpr.append(OxmlElement("w:cantSplit"))
        for cell in row.cells:
            for p in cell.paragraphs:
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.line_spacing = 1.05

doc.core_properties.title = "Arquitetura de Criação de Personagens — One Piece Daggerheart v0.1"
doc.core_properties.subject = "Ancestralidades, comunidades, classes, funções de tripulação e sonhos para o rework v2"
doc.core_properties.author = "Projeto One Piece Daggerheart"
doc.core_properties.keywords = "Daggerheart, One Piece, criação de personagem, ancestralidade, comunidade, classe, tripulação"
doc.save(TARGET)
print(TARGET)
