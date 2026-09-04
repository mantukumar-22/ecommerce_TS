import type { Request, Response, NextFunction } from "express";
import ErrorHandler  from "../utils/utility-class.js";
import type { ControllerType } from "../types/type.js";

export const errorMiddleware = (err : ErrorHandler, req : Request, res : Response, next : NextFunction) => {

    err.message ||= "Internal Server Error";
    err.statusCode ||= 500;

    return res.status(500).json({
        success : false,
        message : err.message
    })
}


export const TryCatch = (func: ControllerType) =>
  (req: Request, res: Response, next: NextFunction) => {
    return Promise.resolve(func(req, res, next)).catch(next);
  };
  