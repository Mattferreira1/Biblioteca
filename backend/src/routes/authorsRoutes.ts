import express from "express";
import { AuthorsController } from "../controllers/AuthorsController";
const authorRoutes = express.Router();
const authorsController = new AuthorsController();

authorRoutes.get("/list", authorsController.list);

authorRoutes.post("/create", authorsController.create);

authorRoutes.get("/find/:id", authorsController.findById);

authorRoutes.put("/update/:id", authorsController.update);

authorRoutes.delete("/delete/:id", authorsController.delete);

export { authorRoutes };
