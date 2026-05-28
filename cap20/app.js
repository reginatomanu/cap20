// ============================================================
// API REST — Gerenciamento de Tarefas
// Tecnologias: Node.js + Express
// ============================================================

const express = require('express');
const app = express();
const port = 3000;

// -----------------------------------------------------------
// Middleware: permite receber e enviar dados em JSON
// -----------------------------------------------------------
app.use(express.json());

// -----------------------------------------------------------
// Middleware de logs: exibe no terminal cada requisição feita
// -----------------------------------------------------------
app.use((req, res, next) => {
  const agora = new Date().toISOString();
  console.log(`[${agora}] ${req.method} ${req.url}`);
  next();
});

// -----------------------------------------------------------
// Simulação do banco de dados (array em memória)
// -----------------------------------------------------------
let tasks = [
  { id: 1, description: 'Comprar pão', status: 'pendente' },
  { id: 2, description: 'Estudar Node.js', status: 'em andamento' },
  { id: 3, description: 'Fazer exercícios', status: 'concluída' }
];

// Controle de ID incremental
let nextId = 4;

// -----------------------------------------------------------
// GET /tasks — Lista todas as tarefas
// Suporta filtro por status: GET /tasks?status=pendente
// -----------------------------------------------------------
app.get('/tasks', (req, res) => {
  const { status } = req.query;

  if (status) {
    const filtradas = tasks.filter(t => t.status === status);
    return res.status(200).json(filtradas);
  }

  res.status(200).json(tasks);
});

// -----------------------------------------------------------
// GET /tasks/:id — Busca uma tarefa pelo ID
// -----------------------------------------------------------
app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }

  res.status(200).json(task);
});

// -----------------------------------------------------------
// POST /tasks — Cria uma nova tarefa
// Body esperado: { "description": "...", "status": "..." }
// -----------------------------------------------------------
app.post('/tasks', (req, res) => {
  const { description, status } = req.body;

  if (!description || description.trim() === '') {
    return res.status(400).json({ error: 'O campo "description" é obrigatório' });
  }

  const newTask = {
    id: nextId++,
    description: description.trim(),
    status: status || 'pendente'
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// -----------------------------------------------------------
// PUT /tasks/:id — Atualiza todos os dados de uma tarefa
// Body esperado: { "description": "...", "status": "..." }
// -----------------------------------------------------------
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }

  const { description, status } = req.body;

  if (!description && !status) {
    return res.status(400).json({ error: 'Envie ao menos "description" ou "status" para atualizar' });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...(description && { description: description.trim() }),
    ...(status && { status })
  };

  res.status(200).json(tasks[taskIndex]);
});

// -----------------------------------------------------------
// PATCH /tasks/:id — Atualiza parcialmente uma tarefa
// -----------------------------------------------------------
app.patch('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }

  const updates = req.body;

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'Nenhum campo enviado para atualização' });
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
  res.status(200).json(tasks[taskIndex]);
});

// -----------------------------------------------------------
// DELETE /tasks/:id — Remove uma tarefa
// -----------------------------------------------------------
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

// -----------------------------------------------------------
// Rota não encontrada (404 genérico)
// -----------------------------------------------------------
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// -----------------------------------------------------------
// Erro interno (500)
// -----------------------------------------------------------
app.use((err, req, res, next) => {
  console.error('Erro interno:', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

// -----------------------------------------------------------
// Inicialização do servidor
// -----------------------------------------------------------
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});