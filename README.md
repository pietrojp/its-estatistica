# ITS de Estatística Descritiva e EDA · tutor "Dado"

Sistema Tutor Inteligente (IA Aplicada à Educação, 2026.2). Ensina 12 conceitos de estatística descritiva e EDA, com modelo de domínio (grafo de pré-requisitos), modelo de aluno (nota 0–100 por conceito) e um tutor conversacional.

## Como rodar
1. `npm install`
2. Copie `.env.example` para `.env` e coloque sua chave do Google AI Studio em `GEMINI_API_KEY` (nunca suba o `.env`).
3. `npm start` e abra http://localhost:3000

Sem servidor/chave, a interface abre em "modo demonstração" (o aluno confere a resposta com o gabarito).

## Scripts
- `npm test`: testa a regra de atualização do modelo de aluno.
- `npm run simular`: roda os 3 cenários do relatório (acerta tudo, erra tudo, misto) e imprime o estado final do grafo.
- `npm run teste-ia`: testa o avaliador com a IA (inclui tentativa de burlar o prompt).

## Arquitetura (quem decide o quê)
- **IA (Gemini)**: só avalia a resposta aberta (correta/incorreta) e escreve o feedback (o que já está certo, pergunta guia, estado afetivo). Nunca altera nota.
- **Código (`studentModel.js` / `index.html`)**: aplica a regra de pontos, decide limiares, recomendações e as opções de próximo passo.
- **Conteúdo**: `frontend/questoes.json` (60 perguntas, diagnóstico, regras) e `frontend/apoio.json` (12 exemplos resolvidos + 12 atividades de lacunas), todos escritos pelo grupo.

## Regras do modelo de aluno (v2)
| Evento | Mudança |
|---|---|
| Acerto no diagnóstico | +35 |
| Acerto de primeira no chat | +15 |
| Acerto no chat após dica | +10 |
| Lacunas completas (1x por conceito) | +8 |
| Erro no chat após dica | 0 (a solução é mostrada; errar não tira pontos) |

Limiares: < 30 iniciante · 30–69 em progresso · ≥ 70 dominado. Pré-requisito < 50 gera sugestão de reforço, sem bloquear.
