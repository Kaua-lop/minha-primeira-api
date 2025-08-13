# Minha Primeira API - Lista de Tarefas

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge)
![Linguagem](https://img.shields.io/badge/linguagem-JavaScript-blue?style=for-the-badge)
![Framework](https://img.shields.io/badge/framework-Node.js%20%7C%20Express-brightgreen?style=for-the-badge)

> API simples para gerenciamento de uma lista de tarefas (To-Do), criada como projeto de aprendizado em Node.js e Express.

Este projeto foi desenvolvido como parte dos meus estudos iniciais em desenvolvimento back-end, focando nos conceitos fundamentais de criação de servidores, rotas e manipulação de requisições HTTP.

---

### 📋 Tabela de Conteúdos

- [Sobre o Projeto](#-sobre-o-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Como Rodar o Projeto](#-como-rodar-o-projeto)
- [Rotas da API](#-rotas-da-api)
- [Autor](#-autor)

---

### 📖 Sobre o Projeto

O objetivo era criar uma API RESTful funcional que permitisse listar e adicionar novas tarefas. Para simplificar, o projeto **não utiliza um banco de dados externo**; as tarefas são armazenadas em um array na memória do servidor, o que significa que serão reiniciadas toda vez que a aplicação for interrompida e iniciada novamente.

---

### 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias:

- **[Node.js](https://nodejs.org/en/)**: Ambiente de execução para o JavaScript no lado do servidor.
- **[Express.js](https://expressjs.com/pt-br/)**: Framework para Node.js que simplifica a criação de APIs e aplicações web.

---

### ⚙️ Como Rodar o Projeto

Siga os passos abaixo para executar o projeto em sua máquina local.

#### Pré-requisitos

Antes de começar, você vai precisar ter as seguintes ferramentas instaladas em sua máquina:
- [Node.js](https://nodejs.org/en/)
- [Git](https://git-scm.com) (Opcional, para clonar o repositório)

#### Rodando a Aplicação

```bash
# 1. Clone este repositório
$ git clone [https://github.com/Kaua-lop/minha-primeira-api.git](https://github.com/Kaua-lop/minha-primeira-api.git)

# 2. Acesse a pasta do projeto no terminal/cmd
$ cd minha-primeira-api

# 3. Instale as dependências
$ npm install

# 4. Execute a aplicação
$ node index.js

# O servidor iniciará na porta:3000 - acesse http://localhost:3000
```

---

### 🗺️ Rotas da API

A API possui as seguintes rotas:

#### `GET /tarefas`
Retorna uma lista com todas as tarefas cadastradas.

**Exemplo de resposta:**
```json
[
  {
    "id": 1,
    "titulo": "Aprender Node.js",
    "concluida": false
  },
  {
    "id": 2,
    "titulo": "Criar minha primeira API",
    "concluida": true
  }
]
```

#### `POST /tarefas`
Adiciona uma nova tarefa à lista. Você precisa enviar os dados da tarefa no corpo (`body`) da requisição em formato JSON.

**Exemplo de corpo da requisição (`body`):**
```json
{
  "titulo": "Fazer o README do projeto",
  "concluida": true
}
```

**Exemplo de resposta (status `201 Created`):**
```json
{
  "id": 3,
  "titulo": "Fazer o README do projeto",
  "concluida": true
}
```

---

### 👨‍💻 Autor

Feito por **Kauã Robert Lopes**.

[![LinkedIn](https://img.shields.io/badge/linkedin-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kaualopes/)
[![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Kaua-lop)

---