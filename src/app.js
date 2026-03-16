import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./infrastructure/config/database.js";
import peliculaRoutes from "./infrastructure/routes/peliculaRoutes.js";
import directorRoutes from "./infrastructure/routes/directorRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API de Peliculas", endpoints: ["/api/peliculas", "/api/directores"] });
});

app.use("/api", peliculaRoutes);
app.use("/api", directorRoutes);

const PORT = process.env.PORT || 3000;

// Conectar a MongoDB y luego iniciar el servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
});

export default app;
