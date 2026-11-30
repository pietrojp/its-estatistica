// Evidência para o relatório: 3 cenários de aluno rodando as regras REAIS do modelo de aluno.
// Uso: npm run simular
const concepts = require('./concepts');
const { createStudent, updateScore } = require('./studentModel');

const PERGUNTAS_POR_CONCEITO = 5;

// Cada "evento" é o que acontece em UMA pergunta do chat
function rodar(nome, politicaDiagnostico, politicaPergunta) {
  const aluno = createStudent();
  for (const c of concepts.filter(c => c.diagnostico)) {
    if (politicaDiagnostico(c)) updateScore(aluno, c.id, 'diagnostico_acerto');
  }
  let n = 0;
  for (const c of concepts) {
    for (let i = 0; i < PERGUNTAS_POR_CONCEITO; i++) {
      for (const ev of politicaPergunta(n++)) updateScore(aluno, c.id, ev);
    }
  }
  const resumo = concepts.map(c => `${String(c.id).padStart(2)}. ${c.nome.padEnd(36)} ${String(aluno[c.id].nota).padStart(3)}  ${aluno[c.id].estado}`);
  const dominados = concepts.filter(c => aluno[c.id].estado === 'dominado').length;
  console.log(`\n=== Cenário: ${nome} (dominados: ${dominados}/12) ===\n` + resumo.join('\n'));
}

rodar('aluno que acerta tudo', () => true, () => ['chat_acerto_primeira']);
rodar('aluno que erra tudo', () => false, () => ['chat_erro_apos_dica']);
// misto: a cada 3 perguntas -> erra (com dica), acerta de primeira, acerta após dica
rodar('aluno misto', c => c.id % 2 === 1, n => [['chat_erro_apos_dica'], ['chat_acerto_primeira'], ['chat_acerto_dica']][n % 3]);
