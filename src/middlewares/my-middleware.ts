import { Request, Response, NextFunction } from "express";
import { request } from "http";

export function myMiddleware(req: Request, res: Response, next: NextFunction) {
  req.user_id = "1232"

console.log("passou pelo Middleware");
  return next();
}
