import express from "express";
import type { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.get("/", async (req: Request, res: Response) => {
  const users = await prisma.user.findMany();
  res.json({ message: "fetched", users });
});

app.post("/", async (req, res) => {
  const user = await prisma.user.create({
    data: {
      real_username: Math.random().toString(),
      password: Math.random().toString(),
    },
  });
  res.json({ message: "created sir", user });
});

app.listen(3000, () => {
  console.log("server started");
});
