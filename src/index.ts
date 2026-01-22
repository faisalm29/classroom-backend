import express from "express";
import { eq } from "drizzle-orm";
import { db } from "./db";
import { demoUsers } from "./db/schema";

const app = express();
const PORT = 8000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the classroom backend" });
});

// Example CRUD route
app.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    const [newUser] = await db
      .insert(demoUsers)
      .values({ name, email })
      .returning();
    res.json(newUser);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});

app.get("/users/:id", async (req, res) => {
  try {
    const users = await db
      .select()
      .from(demoUsers)
      .where(eq(demoUsers.id, parseInt(req.params.id)));
    res.json(users[0] || null);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
