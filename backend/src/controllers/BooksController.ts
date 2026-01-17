import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export class BooksController {
  async list(req: Request, res: Response) {
    try {
      const books = await prisma.books.findMany({
        include: {
          authors: true,
        },
      });
      return res.status(200).json({
        data: books,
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

      if (!data) {
        return res.status(500).json({
          error: "Something went wrong, please try again.",
        });
      }
      if (!data.name && !data.year && !data.description) {
        return res.status(500).json({
          message: "Required fields is missing",
        });
      }

      const newBook = prisma.books
        .create({
          data: data,
        })
        .then(() => {
          return res.status(201).json({
            message: "Book added successfully",
          });
        });
    } catch (e) {
      return res.status(500).json({
        error: e,
      });
    }
  }
  async findById(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    if (!id) {
      return res.status(500).json({
        message: "Id is required.",
      });
    }
    const book = await prisma.books.findFirst({
      where: {
        id: id,
      },
    });
    if (!book) {
      return res.status(500).json({
        message: "Error to find this book",
      });
    }
    return res.status(200).json({
      data: book,
    });
  }
  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const data = req.body;
    if (!id) {
      return res.status(500).json({
        message: "Id is required.",
      });
    }
    if (!data) {
      return res.status(500).json({
        message: "Empty data is not accepted.",
      });
    }
    const updatedUser = await prisma.books.update({
      where: {
        id: id,
      },
      data: data,
    });
    return res.json({
      message: "The book has been updated.",
    });
  }
  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      if (!id) {
        return res.status(500).json({
          message: "Id is required.",
        });
      }
      const deletedBook = await prisma.books.delete({
        where: {
          id: id,
        },
      });

      if (!deletedBook) {
        return res.status(500).json({
          message: "This book not exists",
        });
      }
      return res.status(200).json({
        message: "This book has been deleted",
      });
    } catch (e) {
      return res.status(500).json({
        error: e,
      });
    }
  }
}
