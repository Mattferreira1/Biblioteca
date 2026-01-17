import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export class AuthorsController {
  async list(req: Request, res: Response) {
    try {
      const authors = await prisma.authors.findMany();
      return res.status(200).json({
        authors,
      });
    } catch (e) {
      return res.status(500).json({
        message: "Something went wrong.",
        error: e,
      });
    }
  }
  async create(req: Request, res: Response) {
    try {
      const data = req.body;
      if (!data.name) {
        return res.status(500).json({
          message: "Required fields is missing",
        });
      }
      const newAuthor = prisma.authors
        .create({
          data: data,
        })
        .then(() => {
          return res.status(201).json({
            message: "Book author successfully",
          });
        });
    } catch (e) {
      return res.status(500).json({
        message: "Something went wrong.Try again.",
      });
    }
  }
  async findById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      if (!id) {
        return res.status(500).json({
          message: "Id is required.",
        });
      }
      const data = await prisma.authors.findFirst({
        where: {
          id: id,
        },
      });

      if (!data) {
        return res.status(500).json({
          message: "Something went wrong.Try again.",
        });
      }

      return res.status(200).json({
        data: data,
      });
    } catch (e) {
      return res.status(500).json({
        message: "Something went wrong.Try again.",
      });
    }
  }
  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const data = req.body;
    try {
      if (!id) {
        return res.status(500).json({
          message: "Id is required.",
        });
      }
      await prisma.authors.update({
        where: {
          id,
        },
        data,
      });
      return res.json({
        message: "The author has been updated.",
      });
    } catch (e) {
      return res.status(500).json({
        message: "error",
        error: e,
      });
    }
  }
  async delete(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    try {
      if (!id) {
        return res.status(500).json({
          message: "Id is required.",
        });
      }
      await prisma.authors.delete({
        where: {
          id,
        },
      });
      return res.json({
        message: "The author has been deleted.",
      });
    } catch (e) {
      return res.status(500).json({
        message: "error",
        error: e,
      });
    }
  }
}
