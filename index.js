//Importar o framework Express
const express = require('express');

//Inicializar o Express
const app = express();

//Definir uma porta para o servidor rodar
const PORT = 3000;

//Middleware para o Express entender o JSON
app.use(express.json());

// "Banco de dados" em Memória
// Uma lista simples para guardar as tarefas
// Cada tarefa será um objeto que terá id, titulo e status.
let tarefas = [
    {id: 1, titulo: "Aprender Node.js", concluida: false},
    {id: 2, titulo: "Criar minha primeira API", concluida: true},
    {id: 3, titulo: "Fazer um bolo", concluida: false}
];

// ROTAS

//Rota Principal (GET / )
app.get('/', (req, res) =>{//Mandar uma mensagem
    res.send('<h1>Minha Primeira API de Tarefas</h1><p>Use /tarefas para ver a lista!</p>');
});

// Rota para listar todas as tarefas (GET /tarefas)
app.get('/tarefas', (req, res) =>{
    // res.json() envia a lista de tarefas como resposta no formato JSON
    res.json(tarefas);
});

// Rota para adicionar uma nova tarefa (POST /tarefas)
app.post('/tarefas', (req, res) =>{

    //Pega a nova tarefa que o usuário enviou no corpo (body) da requisição
    const novaTarefa = req.body;

    // Adiciona um ID simples
    novaTarefa.id = tarefas.length + 1;

    // Adiciona a nova tarefa à nossa lista
    tarefas.push(novaTarefa);

    // Retorna a tarefa criada com um status 201 (Created)
    res.status(201).json(novaTarefa);
});

//Inicia o servidor
app.listen(PORT, () =>{
    console.log(`Servidor rodando em htpp://localhost:${PORT}`)
});