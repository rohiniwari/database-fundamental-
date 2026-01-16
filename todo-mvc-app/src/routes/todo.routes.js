import express from "express";
import { getTodos, addTodo, updateTodo, deleteTodo } from "../controllers/todo.controller.js";

const router = express.Router();

router.get("/", getTodos);
router.post("/add", addTodo);
router.put("/update/:todoId", updateTodo);
router.delete("/delete/:todoId", deleteTodo);

export default router;
