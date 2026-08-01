from pathlib import Path
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "documents"
OUT.mkdir(parents=True, exist_ok=True)
TARGET = OUT / "Constituicao_de_Design_e_Balanceamento_One_Piece_Daggerheart_v0.1.docx"

NAVY = "152A46"
BLUE = "265D85"
RED = "A73030"
GOLD = "B38324"
INK = "202833"
MUTED = "5F6873"
PALE_BLUE = "EAF1F6"
PALE_GOLD = "F7F0DF"
PALE_RED = "F7E9E8"
LIGHT = "F3F5F7"
WHITE = "FFFFFF"


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_margins(cell, top=100, start=120, bottom=100, end=120):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for side, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{side}"))
        if node is None:
            node = OxmlElement(f"w:{side}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_cell_width(cell, width_dxa):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_w = tc_pr.find(qn("w:tcW"))
    if tc_w is None:
        tc_w = OxmlElement("w:tcW")
        tc_pr.append(tc_w)
    tc_w.set(qn("w:w"), str(width_dxa))
    tc_w.set(qn("w:type"), "dxa")


def set_table_geometry(table, widths):
    total = sum(widths)
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    tbl_pr = table._tbl.tblPr
    tbl_w = tbl_pr.find(qn("w:tblW"))
    if tbl_w is None:
        tbl_w = OxmlElement("w:tblW")
        tbl_pr.append(tbl_w)
    tbl_w.set(qn("w:w"), str(total))
    tbl_w.set(qn("w:type"), "dxa")
    tbl_ind = tbl_pr.find(qn("w:tblInd"))
    if tbl_ind is None:
        tbl_ind = OxmlElement("w:tblInd")
        tbl_pr.append(tbl_ind)
    tbl_ind.set(qn("w:w"), "120")
    tbl_ind.set(qn("w:type"), "dxa")
    grid = table._tbl.tblGrid
    for child in list(grid):
        grid.remove(child)
    for width in widths:
        col = OxmlElement("w:gridCol")
        col.set(qn("w:w"), str(width))
        grid.append(col)
    for row in table.rows:
        for idx, cell in enumerate(row.cells):
            set_cell_width(cell, widths[idx])
            set_cell_margins(cell)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER


def set_repeat_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    header = OxmlElement("w:tblHeader")
    header.set(qn("w:val"), "true")
    tr_pr.append(header)


def set_run(run, size=None, bold=None, italic=None, color=INK, font="Calibri"):
    run.font.name = font
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), font)
    run._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), font)
    run.font.color.rgb = RGBColor.from_string(color)
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic
    return run


def add_page_number(paragraph):
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run = paragraph.add_run("Página ")
    set_run(run, size=8.5, color=MUTED)
    fld_char1 = OxmlElement("w:fldChar")
    fld_char1.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    fld_char2 = OxmlElement("w:fldChar")
    fld_char2.set(qn("w:fldCharType"), "end")
    run._r.append(fld_char1)
    run._r.append(instr)
    run._r.append(fld_char2)


def add_para(doc, text="", *, style=None, bold_lead=None, keep=False, align=None):
    p = doc.add_paragraph(style=style)
    if align is not None:
        p.alignment = align
    if keep:
        p.paragraph_format.keep_with_next = True
    if bold_lead and text.startswith(bold_lead):
        set_run(p.add_run(bold_lead), bold=True)
        set_run(p.add_run(text[len(bold_lead):]))
    else:
        set_run(p.add_run(text))
    return p


def add_bullets(doc, items, level=0):
    for item in items:
        p = doc.add_paragraph(style="List Bullet" if level == 0 else "List Bullet 2")
        set_run(p.add_run(item))
    return


def add_numbers(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Number")
        set_run(p.add_run(item))
    return


def add_heading(doc, text, level=1):
    p = doc.add_paragraph(style=f"Heading {level}")
    set_run(p.add_run(text), bold=True, color=NAVY if level == 1 else BLUE)
    return p


def add_callout(doc, label, text, kind="blue"):
    palette = {
        "blue": (PALE_BLUE, BLUE),
        "gold": (PALE_GOLD, GOLD),
        "red": (PALE_RED, RED),
    }
    fill, accent = palette[kind]
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.18)
    p.paragraph_format.right_indent = Inches(0.08)
    p.paragraph_format.space_before = Pt(5)
    p.paragraph_format.space_after = Pt(9)
    p_pr = p._p.get_or_add_pPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    p_pr.append(shd)
    borders = OxmlElement("w:pBdr")
    left = OxmlElement("w:left")
    left.set(qn("w:val"), "single")
    left.set(qn("w:sz"), "18")
    left.set(qn("w:space"), "8")
    left.set(qn("w:color"), accent)
    borders.append(left)
    p_pr.append(borders)
    set_run(p.add_run(label + " "), bold=True, color=accent)
    set_run(p.add_run(text), color=INK)
    return p


def add_table(doc, headers, rows, widths, header_fill=NAVY):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = "Table Grid"
    set_repeat_table_header(table.rows[0])
    for idx, header in enumerate(headers):
        cell = table.rows[0].cells[idx]
        set_cell_shading(cell, header_fill)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        set_run(p.add_run(header), size=9, bold=True, color=WHITE)
    for ridx, row_data in enumerate(rows):
        cells = table.add_row().cells
        for idx, value in enumerate(row_data):
            if ridx % 2 == 1:
                set_cell_shading(cells[idx], LIGHT)
            p = cells[idx].paragraphs[0]
            set_run(p.add_run(str(value)), size=9.2, color=INK)
    set_table_geometry(table, widths)
    doc.add_paragraph().paragraph_format.space_after = Pt(0)
    return table


doc = Document()
section = doc.sections[0]
section.page_width = Inches(8.5)
section.page_height = Inches(11)
section.top_margin = Inches(1.0)
section.bottom_margin = Inches(1.0)
section.left_margin = Inches(1.0)
section.right_margin = Inches(1.0)
section.header_distance = Inches(0.492)
section.footer_distance = Inches(0.492)

styles = doc.styles
normal = styles["Normal"]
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
    st = styles[name]
    st.font.name = "Calibri"
    st._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    st._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    st.font.size = Pt(size)
    st.font.bold = True
    st.font.color.rgb = RGBColor.from_string(color)
    st.paragraph_format.space_before = Pt(before)
    st.paragraph_format.space_after = Pt(after)
    st.paragraph_format.keep_with_next = True

for name in ("List Bullet", "List Number", "List Bullet 2"):
    st = styles[name]
    st.font.name = "Calibri"
    st.font.size = Pt(11)
    st.paragraph_format.space_after = Pt(3)
    st.paragraph_format.line_spacing = 1.25
styles["List Bullet"].paragraph_format.left_indent = Inches(0.38)
styles["List Bullet"].paragraph_format.first_line_indent = Inches(-0.19)
styles["List Number"].paragraph_format.left_indent = Inches(0.42)
styles["List Number"].paragraph_format.first_line_indent = Inches(-0.22)
styles["List Bullet 2"].paragraph_format.left_indent = Inches(0.65)
styles["List Bullet 2"].paragraph_format.first_line_indent = Inches(-0.19)

header = section.header
hp = header.paragraphs[0]
hp.alignment = WD_ALIGN_PARAGRAPH.LEFT
set_run(hp.add_run("ONE PIECE DAGGERHEART  |  CONSTITUIÇÃO DE DESIGN"), size=8.2, bold=True, color=MUTED)
footer = section.footer
add_page_number(footer.paragraphs[0])

# Cover
p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(72)
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
set_run(p.add_run("PROJETO DE REWORK"), size=11, bold=True, color=GOLD)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(10)
p.paragraph_format.space_after = Pt(8)
set_run(p.add_run("Constituição de Design\ne Balanceamento"), size=29, bold=True, color=NAVY, font="Calibri")
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(30)
set_run(p.add_run("One Piece para Daggerheart — base do livro v2"), size=14, color=BLUE)
add_callout(doc, "Objetivo.", "Preservar a fantasia expansiva de One Piece sem criar poder gratuito, escolhas obrigatórias ou subsistemas que disputem atenção com o núcleo de Daggerheart.", "gold")
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(105)
set_run(p.add_run("Versão 0.1  •  Documento de pré-produção  •  17 de julho de 2026"), size=9.5, bold=True, color=MUTED)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
set_run(p.add_run("Material não oficial para uso em mesa e desenvolvimento homebrew."), size=8.5, italic=True, color=MUTED)
doc.add_page_break()

add_heading(doc, "Como usar este documento", 1)
add_para(doc, "Este arquivo é a constituição do rework: toda classe, subclasse, arma, carta, Fruta do Diabo e técnica de Haki da v2 deve obedecer a estes limites. Ele não substitui o playtest e não contém ainda o texto final de cada opção. Quando uma regra futura contrariar este documento, a regra futura deve ser revisada ou a constituição deve ser alterada de forma consciente e registrada.")
add_callout(doc, "Status das decisões.", "REGRAS-BASE são decisões assumidas para a v2. HIPÓTESES DE PLAYTEST são números e soluções que só se tornam definitivos após teste. EXCEÇÕES exigem justificativa escrita, custo equivalente e comparação com uma opção oficial.", "blue")
add_heading(doc, "Escopo da primeira fase", 2)
add_bullets(doc, [
    "Reconstruir a arquitetura de poder antes de reescrever conteúdo individual.",
    "Fazer Frutas do Diabo ocuparem orçamento real de personagem.",
    "Transformar Haki em escolha integrada à progressão, sem Pontos de Vontade ou outra moeda paralela.",
    "Dar a espadachins e demais combatentes sem Fruta uma rota completa, expressiva e competitiva.",
    "Criar métricas repetíveis para cartas, classes, equipamentos e encontros.",
    "Preservar os termos da edição oficial brasileira sempre que houver equivalente publicado.",
])
add_heading(doc, "Mapa do documento", 2)
add_numbers(doc, [
    "Diagnóstico da v1 e pilares de design.",
    "Arquitetura de personagem e regra de dois domínios.",
    "Padrão de construção das Frutas do Diabo.",
    "Novo modelo de Haki.",
    "Paridade para espadachins e outros especialistas.",
    "Orçamentos mecânicos, progressão e regras de acumulação.",
    "Protocolo de playtest, critérios de aprovação e migração da v1.",
])

add_heading(doc, "1. Diagnóstico da v1", 1)
add_para(doc, "A v1 tem boas ideias de cenário e já reconhece problemas importantes, mas distribui poder por camadas demais. Classes, subclasses, quatro domínios novos, armas, Haki e Frutas do Diabo foram construídos em ritmos diferentes. A progressão paralela por Pontos de Vontade tenta cobrar Haki e Fruta, porém adiciona uma economia que não existe no núcleo e torna o orçamento total do personagem difícil de comparar.")
add_table(doc, ["Problema", "Efeito em jogo", "Correção da v2"], [
    ("Fruta como camada adicional", "Usuário recebe versatilidade e potência sem abrir mão do kit principal.", "Fruta substitui o domínio flexível da classe."),
    ("Haki em progressão paralela", "Mais uma moeda, mais rastreamento e difícil equivalência com cartas.", "Técnicas disputam aquisição, mão, reserva e custos existentes."),
    ("Espadachim dependente de bônus", "A fantasia vira aumento de dano e compete mal com poderes mais amplos.", "Rotas de técnica, postura, contra-ataque, corte e duelo."),
    ("Conteúdo amplo antes da fundação", "Muitas opções, pouca referência comum para aprovar ou rejeitar efeitos.", "Constituição, modelos, testes e só então produção em escala."),
    ("Acúmulo entre fontes", "Haki + Fruta + arma + classe pode apagar Evasão, resistência e limiares.", "Limites de acumulação e um único efeito principal por resolução."),
], [1900, 3400, 4060])
add_callout(doc, "Princípio de correção.", "A v2 não deve enfraquecer a fantasia; deve cobrar por ela no mesmo orçamento usado pelas outras fantasias.", "gold")

add_heading(doc, "2. Pilares obrigatórios", 1)
pillars = [
    ("Ficção primeiro, regra visível", "A descrição concede permissões narrativas, mas efeitos que vencem conflitos usam teste, custo, limite e contrajogo. A mesa deve entender a regra lendo a carta, sem consultar capítulos distantes."),
    ("Uma escolha, uma renúncia", "Toda grande expansão de alcance, dano, defesa ou controle substitui outra oportunidade real. Não existe Fruta, Haki, raça rara ou arma especial que seja somente ganho."),
    ("Duas fontes principais de identidade", "A classe fornece a estrutura; os dois domínios fornecem a maior parte das técnicas. Nenhum personagem recebe um terceiro domínio pleno por possuir uma vantagem narrativa."),
    ("Rulings sobre regras, limites sobre exceções", "Efeitos permanecem concisos e flexíveis, mas cada poder define verbo central, alvos, proibições, duração e resposta possível."),
    ("Poder horizontal antes de poder vertical", "Novas opções devem criar abordagens diferentes, não apenas números maiores. Mobilidade, informação, proteção e mudança de posição valem tanto quanto dano."),
    ("Holofote é recurso", "Uma característica que concede novas ações, interrupções frequentes ou turnos extras custa mais que um bônus equivalente. Nenhuma construção monopoliza a cena."),
    ("Contrajogo proporcional", "Quanto maior o efeito, mais clara deve ser a janela de reação: teste, alcance, preparo, duração, custo, fraqueza ou frequência."),
    ("Diversão antes da simetria perfeita", "As opções podem ser assimétricas, mas precisam ter valor equivalente ao longo de uma aventura, e não em uma única rolagem ideal."),
]
for title, text in pillars:
    add_heading(doc, title, 3)
    add_para(doc, text)

add_heading(doc, "3. Arquitetura de poder do personagem", 1)
add_callout(doc, "REGRA-BASE — Dois domínios.", "Todo personagem tem acesso a exatamente dois domínios principais. Um personagem sem Fruta usa os dois domínios de sua classe. Um personagem com Fruta usa o Domínio Nuclear da classe e o Domínio da sua Fruta.", "red")
add_heading(doc, "3.1 Domínio Nuclear e Domínio Flexível", 2)
add_para(doc, "Cada classe da v2 deve declarar um Domínio Nuclear e um Domínio Flexível. O Nuclear sustenta a promessa central da classe; o Flexível amplia sua abordagem. Para um Guerreiro/Espadachim, por exemplo, Lâmina tende a ser Nuclear. Para um Capitão, o domínio de liderança deve ser Nuclear. A lista definitiva será fechada durante o rework de classes.")
add_table(doc, ["Personagem", "1º domínio", "2º domínio", "Custo estrutural"], [
    ("Sem Fruta", "Nuclear da classe", "Flexível da classe", "Nenhum; modelo padrão."),
    ("Com Fruta desde a criação", "Nuclear da classe", "Domínio da Fruta", "Abre mão do domínio flexível."),
    ("Come uma Fruta em campanha", "Nuclear da classe", "Domínio da Fruta", "Converte gradualmente as cartas legadas."),
    ("Multiclasse", "Segue regra própria revisada", "Sem terceiro domínio pleno", "Não contorna a regra de dois domínios."),
], [1550, 2150, 2400, 3260])
add_heading(doc, "3.2 Criação e progressão", 2)
add_bullets(doc, [
    "Na criação, escolha as duas cartas de 1º nível normalmente entre os dois domínios acessíveis. Um usuário de Fruta deve escolher ao menos uma carta da Fruta para que o poder tenha presença mecânica inicial.",
    "Ao subir de nível, a carta gratuita pode vir de qualquer um dos dois domínios acessíveis, respeitando o nível da carta.",
    "A mão continua limitada a cinco cartas. Cartas da Fruta usam mão, reserva e Custo de troca normalmente.",
    "Acesso narrativo a uma Fruta não concede automaticamente dano, condições, resistência ou ações extras fora das cartas e da Fundação da Fruta.",
    "Uma opção nunca pode restaurar o domínio flexível perdido enquanto o personagem mantiver acesso pleno à Fruta.",
])
add_heading(doc, "3.3 Comer uma Fruta durante a campanha", 2)
add_numbers(doc, [
    "Registre imediatamente a Fundação da Fruta, incluindo permissões narrativas e fraquezas. Ela ainda não concede uma técnica de combate gratuita.",
    "Escolha o antigo domínio flexível como Legado. O personagem não pode adquirir novas cartas dele.",
    "No próximo repouso longo, troque uma carta do Legado por uma carta da Fruta de nível igual ou inferior, sem custo adicional.",
    "Repita uma troca por repouso longo até não possuir cartas do Legado. O mestre pode acelerar a conversão em uma montagem de treinamento ou salto temporal.",
    "Durante a transição, a soma de cartas da Fruta e do Legado na mão não pode exceder o número de cartas que o personagem possuía no antigo domínio flexível.",
])
add_callout(doc, "Por que converter em vez de apagar?", "O personagem paga o custo estrutural sem perder repentinamente técnicas que definiram sua história. A transição vira parte da ficção e não um prêmio de poder temporário.", "blue")

add_heading(doc, "4. Domínios de Fruta do Diabo", 1)
add_para(doc, "Cada Fruta jogável é tratada como um domínio completo e específico. Isso preserva a identidade de cada poder e segue a escala indicada pelo Homebrew Kit: 21 cartas, com três cartas de 1º nível e duas cartas em cada nível do 2º ao 10º. Um domínio genérico único para todas as Frutas reduziria a personalidade dos poderes e produziria cartas vagas demais.")
add_heading(doc, "4.1 Fundação da Fruta", 2)
add_para(doc, "Toda Fruta recebe uma carta de Fundação, que não ocupa a mão e não é uma carta de domínio. Ela é uma ficha de regras e contém exatamente:")
add_bullets(doc, [
    "Nome, família e frase de fantasia.",
    "Verbo central: o que o poder faz em uma frase curta.",
    "Permissões livres: usos pequenos, seguros e sem resolução automática de conflito central.",
    "Alvos válidos e alvos restritos.",
    "Proibições explícitas: o que o poder nunca faz sem uma carta específica.",
    "Fraqueza ao mar e ao kairoseki, além de contrajogos particulares.",
    "Atributo padrão para testes quando uma carta não determinar outro.",
    "Três fios temáticos que serão desenvolvidos do 1º ao 10º nível.",
])
add_callout(doc, "Uso narrativo livre.", "Pode mudar cor, forma, textura, produzir um efeito pequeno, resolver tarefas triviais ou reforçar interpretação. Não causa dano, não aplica condição, não remove um adversário, não destrói um objetivo de cena e não substitui uma Experiência.", "gold")
add_heading(doc, "4.2 Distribuição das 21 cartas", 2)
add_table(doc, ["Faixa", "Função", "Expectativa"], [
    ("Nível 1", "Identidade", "Três portas de entrada: técnica principal, defesa/mobilidade e utilidade ficcional."),
    ("Níveis 2–4", "Expansão", "Novos usos do verbo; alcance e combinações moderadas; custos simples."),
    ("Níveis 5–7", "Maestria", "Escolhas de especialização, efeitos de cena e sinergias entre fios."),
    ("Níveis 8–9", "Auge", "Técnicas extraordinárias com risco, preparação ou frequência baixa."),
    ("Nível 10", "Despertar", "Muda a escala da cena, nunca elimina toda resposta e nunca vira efeito passivo ilimitado."),
], [1450, 1900, 6010])
add_heading(doc, "4.3 Fios temáticos mínimos", 2)
add_para(doc, "Cada domínio de Fruta deve desenvolver três fios reconhecíveis. Pelo menos um é útil fora de combate e pelo menos um não aumenta dano. Cartas de nível alto retomam ideias estabelecidas em níveis baixos, em vez de introduzir um poder desconectado.")
add_bullets(doc, [
    "Expressão: ataque, criação, transformação ou manipulação central.",
    "Adaptação: defesa, mobilidade, sentidos, posicionamento ou forma alternativa.",
    "Impacto no mundo: exploração, interação social, ofício, conhecimento ou alteração controlada do ambiente.",
])
add_heading(doc, "4.4 Regras por família", 2)
add_para(doc, "Paramecia.", bold_lead="Paramecia.")
add_bullets(doc, [
    "Defina verbo, matéria, alcance e escala com precisão; criatividade amplia aplicações, não ignora custos.",
    "Objetos vestidos, empunhados, carregados ou essenciais à cena exigem teste ou carta específica.",
    "Manipulação de corpo, mente ou órgãos de outro alvo nunca é automática.",
])
add_para(doc, "Zoan.", bold_lead="Zoan.")
add_bullets(doc, [
    "Formas são modos: ao trocar de forma, substitua benefícios em vez de acumular todos.",
    "Ataques naturais competem com armas; não somam gratuitamente todas as características de ambos.",
    "Zoans Míticas ganham versatilidade, não números superiores em todos os eixos; suas cartas mais amplas têm custos ou limites maiores.",
])
add_para(doc, "Logia.", bold_lead="Logia.")
add_bullets(doc, [
    "Intangibilidade nunca é imunidade passiva permanente. Ela aparece como movimento, resistência, reação ou técnica limitada.",
    "O ambiente pode ajudar e também restringir o elemento. Produção, controle e transformação não precisam crescer na mesma carta.",
    "Haki de Armamento permite interação confiável com o corpo real, mas não cancela automaticamente toda defesa ou resistência da carta.",
])
add_heading(doc, "4.5 Fraquezas universais", 2)
add_bullets(doc, [
    "Submersão significativa enfraquece o usuário e impede ativar cartas da Fruta enquanto a condição persistir. A cena determina movimento e resgate; não é morte automática.",
    "Contato efetivo com kairoseki suprime permissões e cartas da Fruta na extensão determinada pelo objeto ou adversário.",
    "Haki, escala, distância, concentração, materiais e condições ambientais oferecem contrajogo quando fizerem sentido; nenhum deles é uma anulação genérica sem rolagem.",
    "Fraqueza não conta como custo de uso se raramente puder ocorrer. Uma técnica forte ainda precisa de custo ou frequência próprios.",
])

add_heading(doc, "5. Haki integrado", 1)
add_callout(doc, "REGRA-BASE — Sem Pontos de Vontade.", "A v2 não usa moeda ou árvore de progressão paralela para Haki. Técnicas de Haki são cartas especiais adquiridas no lugar de cartas de domínio e ocupam os mesmos cinco espaços da mão.", "red")
add_heading(doc, "5.1 Aquisição", 2)
add_bullets(doc, [
    "Ao subir de nível, o jogador pode escolher uma Técnica de Haki disponível em vez da carta de domínio gratuita daquele nível.",
    "Uma Técnica de Haki conta como carta para mão, reserva e Custo de troca, mas não pertence a um domínio e não ativa bônus que exigem quatro cartas do mesmo domínio.",
    "O personagem precisa de treinamento, revelação ou marco narrativo coerente. O requisito narrativo não substitui o custo mecânico.",
    "O personagem pode conhecer mais de uma disciplina, mas a aquisição e os cinco espaços da mão criam especialização natural.",
    "Nenhum personagem precisa de Haki para continuar relevante. Fraquezas, estratégia, equipamento, aliados e ambiente permanecem caminhos válidos.",
])
add_heading(doc, "5.2 Faixas de acesso", 2)
add_table(doc, ["Patamar", "Observação", "Armamento", "Conquistador"], [
    ("1º — nível 1", "Sinais narrativos, sem técnica comprável.", "Sinais narrativos, sem técnica comprável.", "Indisponível."),
    ("2º — níveis 2–4", "Fundamentos: presença, intenção, perigo.", "Fundamentos: toque, guarda, corpos intangíveis.", "Indisponível."),
    ("3º — níveis 5–7", "Antecipação e leitura refinada.", "Infusão, defesa e projeção limitada.", "Apenas prenúncios narrativos."),
    ("4º — níveis 8–10", "Vislumbre do futuro com limite claro.", "Emissão e dano interno com alto custo.", "Técnicas compráveis após aprovação e marco."),
], [1200, 2640, 2640, 2880])
add_para(doc, "As faixas acima são HIPÓTESES DE PLAYTEST. O princípio definitivo é que a técnica mais poderosa de cada disciplina chega tarde, custa oportunidade real e não remove a necessidade de rolagem contra adversários importantes.")
add_heading(doc, "5.3 Identidade das disciplinas", 2)
add_para(doc, "Haki de Observação.", bold_lead="Haki de Observação.")
add_bullets(doc, [
    "Entrega informação acionável, percepção de presença, leitura de intenção e defesa antecipada.",
    "Perguntas ao mestre devem ser específicas e honestas, mas não revelam todo o plano ou ficha do adversário.",
    "Vislumbre do futuro concede uma janela de escolha; não transforma todo ataque inimigo em falha automática.",
])
add_para(doc, "Haki de Armamento.", bold_lead="Haki de Armamento.")
add_bullets(doc, [
    "Permite afetar corpos de Logia e reforça ataque ou proteção, normalmente escolhendo um dos dois por ativação.",
    "Ignorar resistência, adicionar dano e melhorar acerto são benefícios diferentes; uma técnica comum não entrega os três.",
    "Destruição interna é finalizador de alto nível, com rolagem, custo e frequência baixa.",
])
add_para(doc, "Haki do Conquistador.", bold_lead="Haki do Conquistador.")
add_bullets(doc, [
    "É raro por decisão ficcional compartilhada, não por superioridade de personagem ou privilégio de jogador.",
    "Contra lacaios, controla moral e presença. Contra adversários relevantes, cria disputa, condição temporária ou abertura; não derrota automaticamente.",
    "Choques de vontade devem envolver objetivo, risco e consequência para ambos os lados, não apenas uma rolagem de dano em área.",
])
add_heading(doc, "5.4 Custos e frequência", 2)
add_para(doc, "Toda técnica ativa de Haki usa pelo menos uma trava proporcional: marcar Ponto de Fadiga, gastar Ponto de Esperança, fazer teste de ação, exigir gatilho, limitar a uma vez por repouso ou colocar a carta na reserva. Técnicas de reação que protegem sem gastar o holofote devem custar mais que bônus equivalentes usados na própria ação.")

add_heading(doc, "6. Espadachins e especialistas sem Fruta", 1)
add_callout(doc, "Meta de paridade.", "No mesmo nível e com recursos equivalentes, um Espadachim sem Fruta deve ser tão desejável quanto um usuário de Fruta. A Fruta oferece permissões diferentes; não oferece uma versão superior do mesmo combatente.", "gold")
add_heading(doc, "6.1 Quatro fios para a fantasia de espada", 2)
add_bullets(doc, [
    "Técnica: golpes nomeados, precisão, ritmo, alcance produzido pela perícia e finalizadores.",
    "Postura: escolhas de forma que alteram abordagem sem empilhar bônus passivos.",
    "Duelo e resposta: leitura do oponente, aparo, contra-ataque e disputa por posição.",
    "Corte impossível: objetos, terreno, projéteis e obstáculos, com escala adequada ao nível e à importância narrativa.",
])
add_heading(doc, "6.2 Regras de projeto", 2)
add_bullets(doc, [
    "Espadachim não é somente uma lista de bônus de dano. Em cada faixa de níveis deve existir ao menos uma opção de mobilidade/posição, uma defensiva e uma narrativa.",
    "A arma escolhida é expressão da técnica, não requisito para receber números superiores. Estilos de uma, duas ou mais lâminas devem trocar vantagens, não somá-las.",
    "Haki melhora uma rota existente, mas nunca corrige uma classe incompleta. O Espadachim funciona plenamente sem Haki.",
    "Golpes que causam dano Grave, marcam PV diretamente ou ignoram limiares são finalizadores raros e comparados a cartas oficiais do mesmo nível.",
    "Contra-ataques têm gatilho restrito, no máximo uma resolução por ataque inimigo e nunca criam ciclos de reação.",
])
add_heading(doc, "6.3 Teste de equivalência", 2)
add_para(doc, "Compare quatro personagens com o mesmo nível, equipamento e número de cartas: Espadachim sem Haki; Espadachim especialista em Haki; combatente com Zoan; combatente com Paramecia ou Logia. Cada um deve ter dois eixos fortes, dois competentes e um fraco entre dano, defesa, controle, mobilidade e utilidade. Se uma construção for forte em quatro ou cinco eixos, ela precisa abrir mão de cartas, frequência ou recursos até voltar ao perfil.")

add_heading(doc, "7. Orçamento mecânico", 1)
add_heading(doc, "7.1 Quatro bandas de efeito", 2)
add_table(doc, ["Banda", "Uso", "Travas esperadas"], [
    ("P0 — Permissão", "Cor, forma, ferramenta pequena, informação comum, tarefa trivial.", "Sem custo; não resolve conflito central."),
    ("P1 — Padrão", "Um efeito relevante: dano normal, movimento, vantagem situacional ou condição leve.", "Teste ou gatilho; custo baixo se for confiável."),
    ("P2 — Forte", "Dano mais controle, múltiplos alvos, defesa robusta ou mudança de campo.", "Custo + teste/limite; contrajogo explícito."),
    ("P3 — Decisivo", "Finalizador, grande área, negação importante ou transformação da cena.", "Repouso longo/sessão, custo alto, rolagem e resposta."),
], [1450, 4300, 3610])
add_para(doc, "Uma carta normalmente contém um efeito de sua banda. Somar um segundo efeito relevante aumenta a banda ou exige redução de potência, condição mais estreita ou custo adicional. Flexibilidade também é poder: escolher entre três efeitos em uma carta deve reduzir a força de cada opção.")
add_heading(doc, "7.2 Eixos de comparação", 2)
add_table(doc, ["Eixo", "Pergunta de auditoria"], [
    ("Dano", "Supera arma + Proficiência ou adiciona dados/resultado direto com frequência alta?"),
    ("Acerto", "Aumenta rolagem, reduz Dificuldade ou permite repetir? Quantas fontes podem acumular?"),
    ("Defesa", "Aumenta Evasão, reduz dano, concede resistência ou impede o ataque?"),
    ("Controle", "Move, restringe, aplica condição ou remove ações? Há reação e duração?"),
    ("Alcance/área", "Atinge mais longe ou mais alvos sem perder potência?"),
    ("Economia", "Age fora do holofote, evita teste, recupera recurso ou concede nova ação?"),
    ("Versatilidade", "Quantos problemas diferentes a mesma carta resolve?"),
    ("Frequência", "Pode repetir por rodada, cena, repouso ou sessão?"),
], [1900, 7460])
add_heading(doc, "7.3 Custos não equivalentes", 2)
add_bullets(doc, [
    "Gastar Esperança é custo real e narrativamente positivo; marcar Ponto de Fadiga é pressão de resistência. Não trate os dois como idênticos em todo contexto.",
    "Exigir teste não é custo suficiente quando o efeito ainda produz resultado forte em falha.",
    "Uma condição rara de ativação não equilibra um efeito repetível se o jogador puder fabricá-la facilmente.",
    "Colocar carta na reserva é custo maior quando o Custo de troca é alto; documente essa relação.",
    "Uma vez por sessão suporta efeitos mais amplos que uma vez por repouso longo. Uma vez por cena não é apropriado para finalizadores P3.",
])

add_heading(doc, "8. Regras de acumulação e clareza", 1)
add_callout(doc, "REGRA-BASE — Uma resolução principal.", "Um ataque ou teste recebe no máximo um efeito principal de dano e um efeito secundário de posição/condição vindo deste suplemento, salvo finalizador que diga expressamente o contrário.", "red")
add_bullets(doc, [
    "Vantagem não acumula com vantagem. Desvantagem não acumula com desvantagem.",
    "Bônus fixos de acerto concedidos por características deste suplemento não excedem +2 no mesmo teste. Experiências e regras oficiais continuam funcionando conforme o livro básico.",
    "Dados adicionais de dano provenientes de Fruta, Haki, arma e classe: escolha um único efeito principal por ataque. Um finalizador pode romper esse limite, mas recebe frequência P3.",
    "Resistências do mesmo tipo não acumulam. Reduções reativas de dano: use apenas uma, salvo texto explícito de alto nível.",
    "Bônus temporários de Evasão deste suplemento não excedem +2 simultaneamente. Aumentos permanentes oficiais não entram nesse limite.",
    "Nenhuma característica concede ações ou ataques adicionais em cadeia. Um gatilho só pode gerar uma resposta do mesmo personagem por evento.",
    "Efeitos idênticos não acumulam duração ou intensidade; use o maior e renove a duração quando apropriado.",
])
add_heading(doc, "8.1 Fórmula de redação", 2)
add_para(doc, "Escreva na ordem: frequência ou gatilho → teste → custo → alcance/alvo → efeito → duração/encerramento. Uma carta deve caber no espaço previsto e usar termos oficiais. Se uma exceção exige vários parágrafos para funcionar, divida a ideia ou simplifique o efeito.")
add_callout(doc, "Modelo.", "Uma vez por repouso, quando [gatilho], faça um teste de [atributo] contra [Dificuldade]. Em um sucesso, gaste/marque [custo] para afetar [alvo] em alcance [alcance]. [Efeito]. O efeito termina quando [condição].", "blue")

add_heading(doc, "9. Progressão e teto de poder", 1)
add_bullets(doc, [
    "Níveis 1–4 estabelecem identidade e técnicas confiáveis. Não entregam imunidade, derrota automática, voo irrestrito ou controle amplo sem custo.",
    "Níveis 5–7 ampliam escala e permitem combinações, mas preservam Dificuldade, limiares, resistência e papel do grupo.",
    "Níveis 8–10 alcançam feitos lendários. Lendário significa mudar uma batalha ou ilha; não significa resolver uma guerra, derrubar uma frota ou ressuscitar uma população em uma rolagem.",
    "Despertar é carta de 10º nível ou conjunto claramente equivalente. Tem alcance, duração, frequência, custo e forma de resistência definidos.",
    "Nenhum bônus escala simultaneamente por nível, Patamar e Proficiência. Escolha a escala apropriada: Patamar para variação pequena, Proficiência/atributo para média e nível para ampla.",
])
add_heading(doc, "9.1 Poder raro não é poder gratuito", 2)
add_para(doc, "Lunariano, Serafim, Fruta Mítica, Haki do Conquistador, espada lendária ou tecnologia excepcional podem ser raros na ficção. Raridade não autoriza superioridade mecânica permanente. Se uma opção tem mais amplitude, ela paga com domínio, cartas, mão, custo, condição, frequência ou vulnerabilidade.")

add_heading(doc, "10. Protocolo de criação", 1)
add_numbers(doc, [
    "Declare a fantasia em uma frase e liste três fios temáticos.",
    "Defina o que a opção não faz e como adversários respondem.",
    "Escolha uma referência oficial do mesmo tipo e nível.",
    "Classifique o efeito em P0, P1, P2 ou P3 e audite todos os oito eixos.",
    "Escreva o texto em formato de carta usando termos oficiais.",
    "Teste isoladamente e depois com as combinações de maior risco.",
    "Registre resultado, alteração e motivo. Não ajuste apenas por sensação de uma cena.",
])
add_heading(doc, "10.1 Cartão de auditoria obrigatório", 2)
add_table(doc, ["Campo", "Preenchimento"], [
    ("Promessa", "O que o jogador imagina fazer com esta opção?"),
    ("Referência", "Carta/classe/arma oficial do mesmo nível e função."),
    ("Banda", "P0, P1, P2 ou P3."),
    ("Custos", "Esperança, Fadiga, teste, frequência, reserva, posição."),
    ("Contrajogo", "Como um adversário ou a ficção responde?"),
    ("Acúmulos", "Quais fontes conhecidas podem amplificar o efeito?"),
    ("Holofote", "Cria ação, interrupção, repetição ou tempo de mesa adicional?"),
    ("Fora de combate", "Há utilidade real sem substituir outras especialidades?"),
], [1850, 7510])

add_heading(doc, "11. Playtest", 1)
add_heading(doc, "11.1 Grupos de referência", 2)
add_bullets(doc, [
    "A — Espadachim sem Fruta e sem Haki: mede o piso da fantasia marcial.",
    "B — Especialista em Haki sem Fruta: mede o custo de cartas universais.",
    "C — Usuário de Fruta com Haki mínimo: mede domínio substituído e versatilidade.",
    "D — Usuário de Fruta sem Haki: mede se a Fruta funciona sozinha sem virar pacote obrigatório.",
    "E — Personagem de suporte/engenho: mede se combate não apaga os papéis de tripulação.",
])
add_heading(doc, "11.2 Cenas mínimas", 2)
add_numbers(doc, [
    "Duelo contra adversário Solo/Brutamontes equivalente ao Patamar.",
    "Combate com lacaios, ameaça ambiental e objetivo que não seja reduzir PV.",
    "Exploração de ilha com obstáculo de mobilidade, investigação e recurso limitado.",
    "Cena social com interesses opostos e consequência real.",
    "Sequência de três cenas entre repousos para revelar custos que uma luta isolada esconde.",
])
add_heading(doc, "11.3 Métricas de aprovação", 2)
add_table(doc, ["Métrica", "Faixa inicial de aceitação"], [
    ("Dano sustentado", "Diferença de até 15% entre construções da mesma função e risco."),
    ("Dano explosivo", "Pico maior exige gasto/limite proporcional e queda posterior visível."),
    ("Holofote", "Nenhum personagem resolve mais de 35% dos momentos decisivos da sessão."),
    ("Consumo", "Poder forte deixa custo perceptível antes do repouso; custo nunca é decorativo."),
    ("Escolhas", "Ao menos duas cartas por faixa competem de verdade; nenhuma é escolha automática."),
    ("Contrajogo", "Mestre identifica uma resposta válida sem inventar imunidade."),
    ("Diversão", "Jogador relata decisões interessantes, não somente eficiência numérica."),
], [2250, 7110])
add_para(doc, "As porcentagens são HIPÓTESES DE PLAYTEST. Use amostras de várias cenas e grupos; uma sessão não aprova nem condena uma opção. Registre nível, composição, cartas na mão, recursos iniciais, número de rolagens, dano, condições aplicadas, recursos gastos e momentos decisivos.")
add_heading(doc, "11.4 Sinais de reprovação", 2)
add_bullets(doc, [
    "A mesma carta aparece em quase toda construção que tem acesso a ela.",
    "O usuário esquece custos porque existem rastreadores demais.",
    "Uma habilidade resolve combate, exploração e social com o mesmo teste.",
    "O mestre precisa criar imunidade específica para a cena continuar.",
    "O personagem sem Fruta precisa de Haki para alcançar o piso do usuário de Fruta.",
    "A melhor jogada é repetir a mesma técnica em todo holofote.",
    "A opção exige consulta constante ao livro ou discussão recorrente de interpretação.",
])

add_heading(doc, "12. Critérios de publicação", 1)
add_para(doc, "Uma opção só entra no manuscrito v2 quando todos os critérios abaixo forem atendidos:")
add_bullets(doc, [
    "A fantasia e os três fios temáticos são distintos.",
    "O custo estrutural está indicado e não cria terceiro domínio ou progressão paralela.",
    "Existe referência oficial e a comparação foi documentada.",
    "O texto usa termos oficiais e cabe no formato pretendido.",
    "Limites, duração, frequência, alcance e contrajogo são claros.",
    "Acúmulos de maior risco foram testados.",
    "A opção tem valor em mais de uma situação, mas não domina todos os eixos.",
    "O teste incluiu personagem sem Fruta e pelo menos uma cena não centrada em dano.",
    "Alterações de playtest têm registro de motivo e versão.",
])
add_callout(doc, "Regra de remoção.", "Se uma opção não pode ser equilibrada sem perder sua fantasia, mude a fantasia mecânica, transforme-a em elemento narrativo/NPC ou remova-a. Complexidade adicional não é solução automática.", "red")

add_heading(doc, "13. Migração da v1 para a v2", 1)
add_numbers(doc, [
    "Congelar a v1 como referência; nenhuma correção direta será tratada como versão final.",
    "Criar inventário de todo conteúdo: manter conceito, reescrever mecânica, fundir ou remover.",
    "Definir Domínio Nuclear e Flexível de cada classe antes de revisar habilidades.",
    "Revisar primeiro Lâmina/Espadachim e uma classe de suporte para estabelecer extremos de comparação.",
    "Construir um pacote piloto de quatro Frutas: uma Paramecia simples, uma Paramecia complexa, uma Zoan e uma Logia.",
    "Construir o primeiro conjunto de Técnicas de Haki e testá-lo com e sem Fruta.",
    "Só depois expandir ancestralidades, armas especiais, novas classes e catálogo amplo de Frutas.",
])
add_heading(doc, "13.1 Conversão de personagens existentes", 2)
add_bullets(doc, [
    "Personagem sem Fruta mantém os dois domínios definidos pela classe revisada.",
    "Personagem com Fruta mantém o Domínio Nuclear e troca cartas do antigo domínio flexível por cartas da Fruta de nível equivalente.",
    "Pontos de Vontade são removidos. Técnicas de Haki antigas viram cartas; para cada técnica mantida, o jogador troca uma carta de domínio de nível compatível.",
    "Nenhum personagem perde nome, história ou feitos. A conversão preserva identidade ficcional, não necessariamente cada bônus da v1.",
    "O grupo recebe uma sessão de retreinamento após duas sessões de teste para corrigir escolhas sem penalidade.",
])

add_heading(doc, "14. Decisões abertas para o próximo documento", 1)
add_para(doc, "Estas decisões não impedem iniciar o rework, mas precisam ser fechadas antes da produção em escala:")
add_bullets(doc, [
    "Lista final de classes e qual domínio é Nuclear em cada uma.",
    "Quantidade total e níveis exatos das Técnicas de Haki.",
    "Condição mecânica padronizada para submersão e kairoseki.",
    "Quais quatro Frutas formarão o pacote piloto.",
    "Se Espadachim será subclasse de Guerreiro, classe própria ou pacote de subclasses apoiado por Lâmina.",
    "Como a multiclasse interage com a regra de dois domínios sem reabrir a inflação de poder.",
])
add_callout(doc, "Ordem recomendada.", "O próximo arquivo deve ser a matriz de classes e domínios. Em seguida: especificação do Domínio Lâmina/Espadachim, pacote piloto de Frutas e conjunto inicial de Haki.", "gold")

add_heading(doc, "15. Vocabulário oficial adotado", 1)
add_table(doc, ["Usar na v2", "Evitar quando houver equivalente"], [
    ("Ponto de Esperança / Pontos de Esperança", "Hope"),
    ("Ponto de Fadiga / Pontos de Fadiga", "Stress; estresse como termo mecânico"),
    ("Evasão, Dificuldade, Proficiência", "CA, CD, bônus de proficiência"),
    ("Teste de ação, teste de reação, teste de conjuração", "saving throw; spell check"),
    ("Mão, reserva, Custo de troca", "loadout, vault, Recall Cost"),
    ("Repouso, repouso longo, sessão", "descanso curto/longo quando não for citação antiga"),
    ("Pontos de Vida e limiares de dano", "vida abstrata; classe de armadura"),
    ("Patamar, nível, Experiência", "tier, level, perícia"),
], [4200, 5160])

add_heading(doc, "16. Base documental", 1)
add_para(doc, "Este documento foi construído a partir dos três arquivos fornecidos no projeto. As referências abaixo indicam as seções usadas como autoridade de estrutura e terminologia; não significam reprodução integral de texto.")
add_bullets(doc, [
    "Daggerheart — Livro Básico (edição em português): criação e escolha de cartas (p. 21), visão dos domínios (p. 24), leitura de cartas e Custo de troca (p. 26), regras centrais de Evasão/PV/limiares (pp. 91–101) e progressão (pp. 109–111).",
    "Daggerheart Homebrew Kit v1.0: princípios de design (pp. 3–4), construção de domínios, fios temáticos, limitações, Custo de troca e redação de características (pp. 7–10).",
    "One Piece Daggerheart — main.pdf v1: estrutura atual de domínios e classes, revisões, armas, Pontos de Vontade, Haki, exemplos de Frutas do Diabo e catálogo de cartas (especialmente pp. 5–23 e 31–103).",
])
add_para(doc, "Nota editorial: One Piece e Daggerheart pertencem aos seus respectivos titulares. Este documento é um guia de desenvolvimento homebrew não oficial.", align=WD_ALIGN_PARAGRAPH.CENTER)

# Keep table rows intact where possible and style all cells consistently.
for table in doc.tables:
    for row in table.rows:
        tr_pr = row._tr.get_or_add_trPr()
        cant_split = OxmlElement("w:cantSplit")
        tr_pr.append(cant_split)
        for cell in row.cells:
            for paragraph in cell.paragraphs:
                paragraph.paragraph_format.space_after = Pt(2)
                paragraph.paragraph_format.line_spacing = 1.05

# Metadata
doc.core_properties.title = "Constituição de Design e Balanceamento — One Piece Daggerheart v0.1"
doc.core_properties.subject = "Base de regras para o rework do suplemento homebrew"
doc.core_properties.author = "Projeto One Piece Daggerheart"
doc.core_properties.keywords = "Daggerheart, One Piece, homebrew, balanceamento, Fruta do Diabo, Haki"
doc.core_properties.comments = "Documento de pré-produção criado a partir dos materiais fornecidos no workspace."

doc.save(TARGET)
print(TARGET)
