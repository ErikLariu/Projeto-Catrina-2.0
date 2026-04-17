const mysql = require('mysql2');

// cria conexão
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'senha@123456',
  database: 'catrina'
});

// conecta
connection.connect((err) => {
  if (err) {
    console.error('Erro ao conectar:', err);
    return;
  }
  console.log('Conectado ao MySQL!');
});

module.exports = connection;