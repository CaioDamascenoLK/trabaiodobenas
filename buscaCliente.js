async function carregarClientes() {
  const resposta = await fetch('http://localhost:3000/clientes');
  const clientes = await resposta.json();

  const lista = document.getElementById('listaClientes');
  lista.innerHTML = '';

  clientes.forEach(c => {
    const item = document.createElement('li');
    item.textContent = `${c.id} - ${c.nome} (${c.email})`;
    lista.appendChild(item);
  });
}

carregarClientes();
