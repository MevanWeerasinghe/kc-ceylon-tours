import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Validation error",
      details: err.errors.map((e) => ({ path: e.path.join("."), message: e.message })),
    });
    return;
  }

  const e = err as { statusCode?: number; message?: string; code?: number };
  if (e?.code === 11000) {
    res.status(409).json({ error: "A record with this unique slug or email already exists." });
    return;
  }

  console.error("[API Error]", err);
  res.status(e?.statusCode || 500).json({
    error: e?.message || "Internal server error",
  });
}
