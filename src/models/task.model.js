const db = require("../database/db");

// Função para listar todas as tarefas
function getAll() {
    return db.prepare("SELECT * FROM tasks").all();
}

// Função para buscar uma tarefa pelo ID
function getById(id) {
    return db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
}

// Função para criar uma nova tarefa
function create(title) {
    const stmt = db.prepare("INSERT INTO tasks (title) VALUES (?)");
    const result = stmt.run(title);
    return { id: result.lastInsertRowid, title };
}

// Função para atualizar uma tarefa
function update(id, title) {
    db.prepare("UPDATE tasks SET title = ? WHERE id = ?").run(title, id);
    return { id, title };
}

// Função para deletar uma tarefa
function remove(id) {
    db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
}

module.exports = { getAll, getById, create, update, remove };
