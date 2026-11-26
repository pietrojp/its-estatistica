const saida = document.getElementById('saida');

async function mostrarAluno() {
  const resposta = await fetch('/api/aluno');
  const dados = await resposta.json();
  saida.textContent = JSON.stringify(dados.aluno[1], null, 2);
}

document.getElementById('btn-acerto').addEventListener('click', async () => {
  await fetch('/api/aluno/evento', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ conceito: 1, evento: 'chat_acerto_primeira' })
  });
  mostrarAluno();
});

document.getElementById('btn-reset').addEventListener('click', async () => {
  await fetch('/api/aluno/reset', { method: 'POST' });
  mostrarAluno();
});

mostrarAluno();