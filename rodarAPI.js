const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const conexao = require('./acessaBancoNoServidor');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Rota GET → listar clientes
app.get('/clientes', (req, res) => {
  const sql = 'SELECT * FROM clientes';
  conexao.query(sql, (err, results) => {
    if (err) return res.status(500).json({ erro: err });
    res.json(results);
  });
});

// Rota POST → criar novo cliente
app.post('/clientes', (req, res) => {
  const { nome, email, telefone, endereco } = req.body;
  const sql = 'INSERT INTO clientes (nome, email, telefone, endereco) VALUES (?, ?, ?, ?)';
  conexao.query(sql, [nome, email, telefone, endereco], (err, result) => {
    if (err) return res.status(500).json({ erro: err });
    res.json({ mensagem: 'Cliente cadastrado com sucesso!', id: result.insertId });
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
