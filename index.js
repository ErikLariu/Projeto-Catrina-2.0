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

const bcrypt = require('bcrypt');

app.post('/cadastro', async (req, res) => {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).send('Preencha todos os campos');
    }

    try {
        // verificar email existente
        const sqlCheck = 'SELECT id FROM usuarios WHERE email = ?';

        db.query(sqlCheck, [email], async (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).send('Erro no servidor');
            }

            if (result.length > 0) {
                return res.status(409).send('Email já cadastrado');
            }

            // criptografar senha
            const senhaHash = await bcrypt.hash(senha, 10);

            const sqlInsert = `
                INSERT INTO usuarios (nome, email, senha)
                VALUES (?, ?, ?)
            `;

            db.query(sqlInsert, [nome, email, senhaHash], (err) => {
                if (err) {
                    console.log(err);

                    // erro de email duplicado no banco
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).send('Email já cadastrado');
                    }

                    return res.status(500).send('Erro ao cadastrar');
                }

                return res.status(201).send('Usuário cadastrado com sucesso!');
            });
        });

    } catch (erro) {
        console.log(erro);
        return res.status(500).send('Erro interno');
    }
});