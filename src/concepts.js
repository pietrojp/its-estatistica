const concepts = [
  { id: 1,  nome: 'Tipos de variável',                     nivel: 0, preRequisitos: [],        diagnostico: true },
  { id: 2,  nome: 'Tabela de frequências',                 nivel: 1, preRequisitos: [1],       diagnostico: false },
  { id: 3,  nome: 'Medidas de posição',                    nivel: 1, preRequisitos: [1],       diagnostico: true },
  { id: 4,  nome: 'Gráfico de barras',                     nivel: 2, preRequisitos: [2],       diagnostico: false },
  { id: 5,  nome: 'Histograma',                            nivel: 2, preRequisitos: [2],       diagnostico: true },
  { id: 6,  nome: 'Medidas de dispersão',                  nivel: 2, preRequisitos: [3],       diagnostico: false },
  { id: 7,  nome: 'Boxplot (quartis)',                     nivel: 2, preRequisitos: [3],       diagnostico: true },
  { id: 8,  nome: 'Assimetria',                            nivel: 3, preRequisitos: [3, 5],    diagnostico: false },
  { id: 9,  nome: 'Outliers',                              nivel: 3, preRequisitos: [6, 7],    diagnostico: true },
  { id: 10, nome: 'Escolha do gráfico',                    nivel: 3, preRequisitos: [4, 5, 7], diagnostico: false },
  { id: 11, nome: 'Gráfico de dispersão e correlação',     nivel: 3, preRequisitos: [1, 6],    diagnostico: true },
  { id: 12, nome: 'Correlação não é causalidade',          nivel: 4, preRequisitos: [11],      diagnostico: false }
];

module.exports = concepts;