# 📋 API REST — Gerenciamento de Tarefas

API REST desenvolvida com Node.js e Express para gerenciamento de tarefas.

**Aluna:** Manuella Vieira Reginato  
**RA:** 2767120

---

## 🚀 Como executar

```bash
npm install
node app.js
```

Acesse: `http://localhost:3000`

---

## 🛣️ Rotas

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/tasks` | Lista todas as tarefas |
| GET | `/tasks?status=X` | Filtra por status |
| GET | `/tasks/:id` | Busca por ID |
| POST | `/tasks` | Cria uma tarefa |
| PUT | `/tasks/:id` | Atualiza uma tarefa |
| PATCH | `/tasks/:id` | Atualiza parcialmente |
| DELETE | `/tasks/:id` | Remove uma tarefa |

---

## 📦 Exemplo de Body (POST/PUT)

```json
{
  "description": "Estudar APIs REST",
  "status": "pendente"
}
```

---

## 📡 Status Codes

| Código | Significado |
|--------|-------------|
| 200 | Sucesso |
| 201 | Criado |
| 204 | Deletado (sem conteúdo) |
| 400 | Requisição inválida |
| 404 | Não encontrado |
| 500 | Erro interno |

---

## 🛠️ Tecnologias

- Node.js
- Express
