import { Request, Response, NextFunction } from "express";
import { AnyZodObject, ZodError } from "zod";

export const validate = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: error.errors[0]?.message || "Validation failed",
          details: error.errors,
        });
        return;
      }
      res.status(400).json({ success: false, error: "Invalid request payload" });
    }
  };
};
