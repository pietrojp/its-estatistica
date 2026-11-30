require('dotenv').config();
const express = require('express');
const path = require('path');
const concepts = require('./concepts');
const { createStudent, updateScore, EVENTOS } = require('./studentModel');
const { avaliarResposta } = require('./tutor');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Sem login nem salvamento entre sessões (fora do escopo): um aluno só, em memória
let aluno = createStudent();

// Rota de teste: confirma que o servidor responde
app.get('/api/ping', (req, res) => {
  res.json({ ok: true, mensagem: 'Servidor respondendo' });
});

// Devolve os conceitos e as notas atuais do aluno
app.get('/api/aluno', (req, res) => {
  res.json({ conceitos: concepts, aluno });
});

// Aplica um evento manual a um conceito
app.post('/api/aluno/evento', (req, res) => {
  const { conceito, evento } = req.body;
  try {
    const resultado = updateScore(aluno, conceito, evento);
    res.json({ conceito, evento, resultado });
  } catch (erro) {
    res.status(400).json({ erro: erro.message, eventosValidos: Object.keys(EVENTOS) });
  }
});

// Zera o aluno (útil para testar de novo)
app.post('/api/aluno/reset', (req, res) => {
  aluno = createStudent();
  res.json({ ok: true });
});

// Rota principal do tutor: avalia a resposta aberta com a IA e atualiza o modelo do aluno
app.post('/api/avaliar', async (req, res) => {
  const { questao_id, resposta, usou_dica = false, tentativa = 1 } = req.body || {};

  if (!questao_id || typeof resposta !== 'string' || !resposta.trim()) {
    return res.status(400).json({
      erro: 'Envie questao_id e uma resposta não vazia.'
    });
  }

  try {
    // 1. A IA devolve apenas { questaoId, conceito, resultado: 'correta' | 'incorreta', motivo }
    const avaliacao = await avaliarResposta(questao_id, resposta);

    // 2. O código do servidor (nunca a IA) decide o evento e atualiza a nota do aluno
    let evento = null;
    if (avaliacao.resultado === 'correta') {
      evento = usou_dica ? 'chat_acerto_dica' : 'chat_acerto_primeira';
    } else if (usou_dica || Number(tentativa) >= 2) {
      evento = 'chat_erro_apos_dica'; // 0 pontos: errar não pune, só encerra a pergunta com a solução
    }
    // Se errou na 1ª tentativa sem dica (!usou_dica), a nota ainda não muda: o tutor dá a dica antes da solução.

    const estadoConceito = evento
      ? updateScore(aluno, avaliacao.conceito, evento)
      : aluno[avaliacao.conceito];

    return res.json({
      resultado: avaliacao.resultado,
      motivo: avaliacao.motivo,
      acertou: avaliacao.acertou,
      pergunta_guia: avaliacao.pergunta_guia,
      estado_afetivo: avaliacao.estado_afetivo,
      evento,
      nota: estadoConceito.nota,
      estado: estadoConceito.estado
    });
  } catch (erro) {
    console.error('[POST /api/avaliar]', erro.message);

    if (erro.message.startsWith('Questão inexistente') || erro.message === 'Resposta vazia') {
      return res.status(400).json({ erro: erro.message });
    }

    return res.status(502).json({
      erro: 'Falha ao avaliar a resposta com o tutor de IA.',
      detalhe: erro.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});