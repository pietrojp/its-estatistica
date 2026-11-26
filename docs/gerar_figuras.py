"""Gera as figuras das questões do ITS de EDA. Uso: python gerar_figuras.py [pasta_saida]"""
import os, sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import MaxNLocator

X8 = list(range(1, 9))
Y_POS = [3.5, 4.0, 5.5, 5.0, 6.5, 7.5, 7.0, 9.0]
Y_NEG = [9.0, 8.2, 7.5, 7.7, 5.9, 5.1, 4.4, 3.0]
Y_NUL = [5, 2, 7, 4, 6, 3, 7, 4]
XU = [-3, -2, -1, 0, 1, 2, 3]
YU = [9, 4, 1, 0, 1, 4, 9]

SPECS = {
 "D3":  ("hist", dict(edges=[150,160,170,180,190], freqs=[6,18,12,4], xlabel="Altura (cm)", title="Alturas de 40 pessoas")),
 "D4":  ("box",  dict(stats=[dict(label="", whislo=10, q1=20, med=30, q3=50, whishi=70, fliers=[])], xlabel="Valor", title="Boxplot")),
 "D5":  ("box",  dict(stats=[dict(label="", whislo=2, q1=10, med=20, q3=30, whishi=50, fliers=[])], xlabel="Valor", title="Boxplot (Q1 = 10 e Q3 = 30)", note=True)),
 "D6":  ("scatter", dict(x=X8, y=Y_NEG, xlabel="x", ylabel="y", title="Gráfico de dispersão")),
 "Q4.1": ("bars", dict(labels=["Sistemas","Engenharia","Direito"], values=[30,20,10], ylim=(0,35), ylabel="Nº de alunos", title="Alunos por curso")),
 "Q4.2": ("bars", dict(labels=["Empresa A","Empresa B"], values=[96,98], ylim=(95,99), ylabel="% de clientes satisfeitos", title="Satisfação dos clientes")),
 "Q4.3": ("bars", dict(labels=["Chocolate","Morango","Baunilha","Limão"], values=[45,30,15,10], ylim=(0,50), ylabel="Unidades vendidas", title="Vendas por sabor")),
 "Q5.1": ("hist", dict(edges=[10,20,30,40,50], freqs=[5,20,15,10], xlabel="Idade (anos)", title="Idades de 50 pessoas")),
 "Q5.2": ("hist_bars", dict(edges=[150,160,170,180,190], freqs=[6,18,12,4], labels=["Sistemas","Engenharia","Direito"], values=[30,20,10])),
 "Q5.3": ("hist", dict(edges=[0,5,10,15,20,25], freqs=[6,24,18,9,3], xlabel="Tempo de espera (min)", title="Espera de 60 clientes")),
 "Q7.1": ("box",  dict(stats=[dict(label="", whislo=5, q1=15, med=22, q3=40, whishi=60, fliers=[])], xlabel="Valor", title="Boxplot")),
 "Q7.3": ("box",  dict(stats=[dict(label="Turma A", whislo=4, q1=5, med=6, q3=7, whishi=9, fliers=[]),
                              dict(label="Turma B", whislo=2, q1=4, med=6, q3=9, whishi=10, fliers=[])], xlabel="Nota", title="Notas das turmas")),
 "Q8.1": ("hist", dict(edges=[0,10,20,30,40,50,60], freqs=[30,25,15,8,4,2], xlabel="Valor", title="Distribuição A")),
 "Q8.3": ("hist", dict(edges=[0,10,20,30,40,50,60], freqs=[2,4,8,15,25,30], xlabel="Valor", title="Distribuição B")),
 "Q8.4": ("hist", dict(edges=[0,10,20,30,40,50], freqs=[5,15,30,15,5], xlabel="Valor", title="Distribuição C")),
 "Q9.1": ("box",  dict(stats=[dict(label="", whislo=8, q1=20, med=28, q3=40, whishi=55, fliers=[90])], xlabel="Valor", title="Boxplot")),
 "Q11.1": ("scatter", dict(x=X8, y=Y_POS, xlabel="Horas de estudo por semana", ylabel="Nota na prova", title="Estudo e nota")),
 "Q11.3": ("scatter", dict(x=X8, y=Y_NUL, xlabel="x", ylabel="y", title="Gráfico de dispersão")),
 "Q11.5": ("scatter", dict(x=XU, y=YU, xlabel="x", ylabel="y", title="Gráfico de dispersão")),
}

def _hist(ax, p):
    e = np.array(p["edges"]); ax.bar(e[:-1], p["freqs"], width=np.diff(e), align="edge", edgecolor="black", color="#8fb4e3")
    ax.set_xticks(e); ax.yaxis.set_major_locator(MaxNLocator(integer=True)); ax.set_xlabel(p["xlabel"]); ax.set_ylabel("Frequência"); ax.set_title(p["title"], fontsize=10)
    ax.yaxis.grid(True, alpha=.4); ax.set_axisbelow(True)

def _bars(ax, p):
    ax.bar(p["labels"], p["values"], color="#8fb4e3", edgecolor="black")
    ax.set_ylim(*p["ylim"]); ax.set_ylabel(p["ylabel"]); ax.set_title(p.get("title", ""), fontsize=10)
    ax.yaxis.grid(True, alpha=.4); ax.set_axisbelow(True)

def _box(ax, p):
    kw = dict(showfliers=True, patch_artist=True, boxprops=dict(facecolor="#8fb4e3"),
              medianprops=dict(color="black", linewidth=2))
    try:
        ax.bxp(p["stats"], orientation="horizontal", **kw)  # matplotlib >= 3.10
    except TypeError:
        ax.bxp(p["stats"], vert=False, **kw)                # versões mais antigas
    ax.set_xlabel(p["xlabel"]); ax.set_title(p["title"], fontsize=10); ax.xaxis.grid(True, alpha=.4); ax.set_axisbelow(True)
    if p.get("note"):
        s = p["stats"][0]
        ax.annotate("Q1 = 10", (s["q1"], 1.28), ha="center", fontsize=9); ax.annotate("Q3 = 30", (s["q3"], 1.28), ha="center", fontsize=9)

def _scatter(ax, p):
    ax.scatter(p["x"], p["y"], color="#1f4e9c"); ax.set_xlabel(p["xlabel"]); ax.set_ylabel(p["ylabel"])
    ax.set_title(p["title"], fontsize=10); ax.grid(True, alpha=.4); ax.set_axisbelow(True)

def main(out="figuras"):
    os.makedirs(out, exist_ok=True)
    for qid, (kind, p) in SPECS.items():
        if kind == "hist_bars":
            fig, axs = plt.subplots(1, 2, figsize=(9, 3.3))
            _hist(axs[0], dict(edges=p["edges"], freqs=p["freqs"], xlabel="Altura (cm)", title="Gráfico 1"))
            _bars(axs[1], dict(labels=p["labels"], values=p["values"], ylim=(0, 35), ylabel="Nº de alunos", title="Gráfico 2"))
        else:
            fig, ax = plt.subplots(figsize=(5.2, 3.4))
            {"hist": _hist, "bars": _bars, "box": _box, "scatter": _scatter}[kind](ax, p)
        fig.tight_layout(); fig.savefig(os.path.join(out, qid + ".png"), dpi=110); plt.close(fig)

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "figuras")
