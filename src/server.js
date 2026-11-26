const express = require('express');
const path = require('path');
const concepts = require('./concepts');
const { createStudent, updateScore, EVENTOS } = require('./studentModel');

const app = express();
const PORT = 3000;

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

// Aplica um evento a um conceito. Corpo: { "conceito": 1, "evento": "chat_acerto_primeira" }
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

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});