import { Router } from "express";
import bcrypt from "bcrypt";
import passport from "../auth.js";
import { prisma } from "../lib/prisma.js";
import type { Request, Response, NextFunction } from "express";

const router = Router();

router.post("/register", async (req: Request, res: Response) => {
  const { email, password, name } = req.body;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    res.status(409).json({ error: "Email already in use" });
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashed, name },
  });

  req.login({ id: user.id, email: user.email, name: user.name }, (err) => {
    if (err) {
      res.status(500).json({ error: "Login failed after registration" });
      return;
    }
    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  });
});

router.post(
  "/login",
  passport.authenticate("local"),
  (req: Request, res: Response) => {
    res.json({ user: req.user });
  },
);

router.post("/logout", (req: Request, res: Response, next: NextFunction) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ message: "Logged out" });
  });
});

export default router;
