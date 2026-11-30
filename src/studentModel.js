const concepts = require('./concepts');

const MIN_SCORE = 0;
const MAX_SCORE = 100;
const INITIAL_SCORE = 0;

// Pontos de cada evento (tabela da seção 3 do pré-projeto)
const EVENTOS = {
  diagnostico_acerto: 35,
  diagnostico_erro: 0,
  chat_acerto_primeira: 15,
  chat_acerto_dica: 10,
  chat_erro_apos_dica: 0, // decisão de design: errar não tira pontos (motivação)
  lacuna_acerto: 8        // atividade de completar lacunas, 1x por conceito
};

// Limiares: < 30 iniciante, 30 a 69 em progresso, >= 70 dominado
function getState(score) {
  if (score < 30) return 'iniciante';
  if (score < 70) return 'em_progresso';
  return 'dominado';
}

// Cria um aluno com os 12 conceitos em 0
function createStudent() {
  const student = {};
  for (const concept of concepts) {
    student[concept.id] = {
      nota: INITIAL_SCORE,
      estado: getState(INITIAL_SCORE)
    };
  }
  return student;
}

// Aplica um evento à nota de um conceito, mantendo entre 0 e 100
function updateScore(student, conceptId, evento) {
  if (!student[conceptId]) {
    throw new Error(`Conceito inexistente: ${conceptId}`);
  }
  if (!(evento in EVENTOS)) {
    throw new Error(`Evento inexistente: ${evento}`);
  }
  const novaNota = student[conceptId].nota + EVENTOS[evento];
  student[conceptId].nota = Math.min(MAX_SCORE, Math.max(MIN_SCORE, novaNota));
  student[conceptId].estado = getState(student[conceptId].nota);
  return student[conceptId];
}

module.exports = { createStudent, updateScore, getState, EVENTOS, MIN_SCORE, MAX_SCORE };