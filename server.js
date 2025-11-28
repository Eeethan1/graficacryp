// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());

app.get("/api/bitcoin", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin"
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();
    console.log("Respuesta CoinGecko:", data);
    res.json(data);
  } catch (error) {
    console.error("Error al obtener datos:", error.message);
    res.status(500).json({ error: "Error al obtener datos de CoinGecko" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});