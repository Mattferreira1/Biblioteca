import express from "express";
import { BooksController } from "../controllers/BooksController";

const booksRoutes = express.Router();
const booksController = new BooksController();

booksRoutes.get("/list", booksController.list);

booksRoutes.post("/create", booksController.create);

booksRoutes.get("/find/:id", booksController.findById);

booksRoutes.put("/update/:id", booksController.update);

booksRoutes.delete("/delete/:id", booksController.delete);

export { booksRoutes };
