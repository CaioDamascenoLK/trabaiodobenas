document.getElementById('formCliente').addEventListener('submit', async (e) => {
  e.preventDefault();

  const cliente = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    telefone: document.getElementById('telefone').value,
    endereco: document.getElementById('endereco').value
  };

  const resposta = await fetch('http://localhost:3000/clientes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente)
  });

  const resultado = await resposta.json();
  alert(resultado.mensagem || 'Erro ao cadastrar cliente');
});
