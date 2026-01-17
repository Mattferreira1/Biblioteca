import express, { Request, Response } from "express";
import { prisma } from "./utils/prisma";
import { booksRoutes } from "./routes/booksRoutes";
import { authorRoutes } from "./routes/authorsRoutes";

const app = express();
app.use(express.json());
app.use("/books", booksRoutes);
app.use("/authors", authorRoutes);

app.get("/", async (req: Request, res: Response) => {
  const users = await prisma.users.findMany();

  return res.status(200).json(users);
});
// app.post("/authors/create", (req: Request, res: Response) => {
//   const requestBody = req.body;
//   const newAuthor = prisma.authors
//     .create({
//       data: requestBody,
//     })
//     .then(() => {
//       return res.json({
//         message: "added",
//       });
//     });
// });

app.listen(5000, () => {
  console.log("server is running");
});
