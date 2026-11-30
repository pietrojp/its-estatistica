const { createStudent, updateScore } = require('./studentModel');

const aluno = createStudent();

console.log('Inicial:', aluno[1]);
console.log('Diagnóstico certo (+35):', updateScore(aluno, 1, 'diagnostico_acerto'));
console.log('Acerto de primeira (+15):', updateScore(aluno, 1, 'chat_acerto_primeira'));
console.log('Acerto após dica (+10):', updateScore(aluno, 1, 'chat_acerto_dica'));
console.log('Acerto de primeira (chega a 70+):', updateScore(aluno, 1, 'chat_acerto_primeira'));
console.log('Acerto de primeira (+15):', updateScore(aluno, 1, 'chat_acerto_primeira'));
console.log('Acerto de primeira (passaria de 100, deve parar em 100):', updateScore(aluno, 1, 'chat_acerto_primeira'));
console.log('Acerto de primeira (continua em 100):', updateScore(aluno, 1, 'chat_acerto_primeira'));
console.log('Erro após dica (0: errar não tira pontos):', updateScore(aluno, 1, 'chat_erro_apos_dica'));
console.log('Erro com nota 0 (não pode ficar negativa):', updateScore(aluno, 2, 'chat_erro_apos_dica'));
console.log('Lacunas (+8, 1x por conceito):', updateScore(aluno, 3, 'lacuna_acerto'));
