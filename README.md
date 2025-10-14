# My First API – Task List

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge)
![Linguagem](https://img.shields.io/badge/linguagem-JavaScript-blue?style=for-the-badge)
![Framework](https://img.shields.io/badge/framework-Node.js%20%7C%20Express-brightgreen?style=for-the-badge)

> A simple API for managing a To-Do list, created as a learning project using Node.js and Express.

This project was developed as part of my initial studies in back-end development, focusing on the fundamental concepts of creating servers, routes, and handling HTTP requests.

### 📋 Table of Contents

-[About the Project](#-about-the-project)
-[Technologies Used](#-technologies-used)
-[How to Run the Project](#-how-to-run-the-project)
-[API Routes](#-api-routes)
-[Author](#-author)

### 📖 About the Project

The goal was to create a functional RESTful API that allows listing and adding new tasks.
For simplicity, the project does not use an external database — tasks are stored in an in-memory array on the server, which means they are reset every time the application is stopped and restarted.

### 🚀 Technologies Used

The project was built using the following technologies:

-**[Node.js](https://nodejs.org/en/)**: JavaScript runtime environment for the server side.
-**[Express.js](https://expressjs.com/pt-br/)**: A Node.js framework that simplifies building APIs and web applications.

### ⚙️ How to Run the Project

Follow the steps below to run the project locally on your machine.

### Prerequisites

Before starting, make sure you have the following tools installed:
-[Node.js](https://nodejs.org/en/)
-[Git](https://git-scm.com)(optional, to clone the repository)

### Running the Application

```bash
# 1. Clone this repository
$ git clone https://github.com/Kaua-lop/minha-primeira-api.git

# 2. Navigate to the project folder
$ cd minha-primeira-api

# 3. Install dependencies
$ npm install

# 4. Run the application
$ node index.js

# The server will start on port:3000 - access http://localhost:3000
```

---

### 🗺️ API Routes

The API provides the following routes:

#### GET /tarefas
Returns a list of all registered tasks.
**Example response:**
```json
[
  {
    "id": 1,
    "titulo": "Learn Node.js",
    "concluida": false
  },
  {
    "id": 2,
    "titulo": "Build my first API",
    "concluida": true
  }
]
```

#### POST /tarefas
Adds a new task to the list.
You must send the task data in the request body as JSON.

**Example request body:**
```json
{
  "titulo": "Write the project README",
  "concluida": true
}
```
**Example response (status 201 Created):**
```json
{
  "id": 3,
  "titulo": "Write the project README",
  "concluida": true
}
```
---

### 👨‍💻 Author

Developed by Kauã Robert Lopes.

[![LinkedIn](https://img.shields.io/badge/linkedin-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kaualopes/)
[![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Kaua-lop)

---
