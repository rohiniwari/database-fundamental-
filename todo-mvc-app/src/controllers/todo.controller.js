import { readTodos, writeTodos } from "../models/todo.model.js";

export const getTodos = (req, res) => {
  try {
    const todos = readTodos();
    res.status(200).json(todos);
  } catch {
    res.status(500).json({ error: "Failed to fetch todos" });
  }
};

export const addTodo = (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }
    const todos = readTodos();
    const newTodo = { id: Date.now(), title, completed: false };
    todos.push(newTodo);
    writeTodos(todos);
    res.status(201).json({ message: "Todo created", todo: newTodo });
  } catch {
    res.status(500).json({ error: "Failed to add todo" });
  }
};

export const updateTodo = (req, res) => {
  try {
    const todos = readTodos();
    const todo = todos.find(t => t.id == req.params.todoId);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    Object.assign(todo, req.body);
    writeTodos(todos);
    res.status(200).json({ message: "Todo updated", todo });
  } catch {
    res.status(500).json({ error: "Failed to update todo" });
  }
};

export const deleteTodo = (req, res) => {
  try {
    const todos = readTodos();
    const index = todos.findIndex(t => t.id == req.params.todoId);
    if (index === -1) return res.status(404).json({ error: "Todo not found" });
    const deleted = todos.splice(index, 1);
    writeTodos(todos);
    res.status(200).json({ message: "Todo deleted", todo: deleted[0] });
  } catch {
    res.status(500).json({ error: "Failed to delete todo" });
  }
};
