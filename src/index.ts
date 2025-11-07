import { Elysia } from "elysia";
import { configDotenv } from "dotenv";
import db from "./config/db";

configDotenv();

const PORT = process.env.PORT || 5000;

try {
  const app = new Elysia();

  app.get("/", () => {
    return {
      message: "bun elysis social app up and running!",
    };
  });

  app.use([]);

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);

    try {
      const testDb = db.query("SELECT 1").all();
      console.log(`Db ${testDb.length > 0 ? "OK" : "issue"}`);
    } catch (e) {
      console.error("DB error", e);
    }
  });
} catch (error) {
  console.error("Error in starting server");
  console.error(error);
}
