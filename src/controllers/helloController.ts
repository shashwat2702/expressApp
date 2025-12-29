import { Request, Response } from 'express';

export const getHello = (req: Request, res: Response): void => {
  res.status(200).json({
    message: 'Hello World!'
  });
};
