import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
app.use(express.json());

const prisma = new PrismaClient();

app.get("/", (req, res) => {
  res.send("API çalışıyor 🚀");
});

// Kullanıcı oluştur
app.post("/users", async (req, res) => {
  const { email, name } = req.body;

  const user = await prisma.user.create({
    data: { email, name }
  });

  res.json(user);
});

// Tüm kullanıcılar
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
