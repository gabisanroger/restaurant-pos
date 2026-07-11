import { Request, Response } from "express";
import * as authService from "./auth.service";

export async function register(req: Request, res: Response) {
  try {
    const { username, password, fullName, roleId } = req.body;

    const user = await authService.register(
      username,
      password,
      fullName,
      roleId
    );

    res.status(201).json(user);
  } catch (err: any) {
    res.status(400).json({
      message: err.message,
    });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { username, password } = req.body;

    const result = await authService.login(
      username,
      password
    );

    res.json(result);
  } catch (err: any) {
    res.status(401).json({
      message: err.message,
    });
  }
}