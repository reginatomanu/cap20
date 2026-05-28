======================================
  API REST — Gerenciamento de Tarefas
======================================

Aluna: Manuella Vieira Reginato
RA: 2767120

--------------------------------------
COMO EXECUTAR
--------------------------------------

1. npm install
2. node app.js
3. Acesse: http://localhost:3000

--------------------------------------
ROTAS
--------------------------------------

GET    /tasks              → Lista todas as tarefas
GET    /tasks?status=X     → Filtra por status
GET    /tasks/:id          → Busca por ID
POST   /tasks              → Cria tarefa
PUT    /tasks/:id          → Atualiza tarefa
PATCH  /tasks/:id          → Atualiza parcialmente
DELETE /tasks/:id          → Remove tarefa

--------------------------------------
EXEMPLO DE BODY (POST/PUT)
--------------------------------------

{
  "description": "Estudar APIs REST",
  "status": "pendente"
}

--------------------------------------
STATUS CODES
--------------------------------------

200 - Sucesso
201 - Criado
204 - Deletado (sem conteúdo)
400 - Requisição inválida
404 - Não encontrado
500 - Erro interno
