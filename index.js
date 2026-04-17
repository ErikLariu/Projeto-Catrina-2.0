const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

const db = require('./db');

// Motor de templates EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir arquivos estáticos (CSS, imagens, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Parse de dados de formulário
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota de cadastro
app.get('/cadastro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'utilits', 'cadastro.html'));
});

// Rota de recuperação de conta
app.get('/recuperar', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'utilits', 'recuperesuaconta.html'));
});

app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'utilits', 'recuperesuaconta.html'));
});

// Tratamento de rota não encontrada (404)
app.use((req, res) => {
  res.status(404).send('<h1>Página não encontrada</h1><a href="/">Voltar ao início</a>');
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});