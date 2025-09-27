# ToDo List API

Esta é uma API simples de tarefas (ToDo List) construída com Node.js, Express e SQLite.

## Pré-requisitos

- Node.js >= 18
- npm
- Docker (opcional, para rodar em container)

## Instalação

1. Clone o repositório:
   ```sh
   git clone https://github.com/marczlle/to-do-list.git
   cd to-do-list 

2. Instale as dependências:
    ```npm install```

## Rodando a API

- Localmente
    1. Inicie o servidor:
    ```npm start ```
    2. A API estará disponível em http://localhost:3000/tasks.

- Com Docker
    1. Construa e suba os containers:
    ```docker-compose up --build```
    2. A API estará disponível em http://localhost:3000/tasks.

## Endpoints

GET /tasks — Lista todas as tarefas

POST /tasks — Cria uma nova tarefa ({ "title": "Ex README" })

PUT /tasks/:id — Atualiza uma tarefa

DELETE /tasks/:id — Remove uma tarefa

## Rodando os testes

Os testes estão em tests/tasks.test.js e usam Jest + Supertest.

Para executar: ```npm test```

