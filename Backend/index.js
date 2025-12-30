const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5500;

app.use(cors());
app.use(express.json());

// Datos de ejemplo: 10 vuelos con distintas aerolíneas
const vuelos = [
  { numeroVuelo: "AV123", origen: "Bogotá", destino: "Medellín", fecha: "2025-12-30", aerolinea: "Avianca" },
  { numeroVuelo: "LA456", origen: "Bogotá", destino: "Cali", fecha: "2025-12-31", aerolinea: "LATAM" },
  { numeroVuelo: "CO789", origen: "Medellín", destino: "Cartagena", fecha: "2025-12-30", aerolinea: "Copa" },
  { numeroVuelo: "IB101", origen: "Madrid", destino: "Bogotá", fecha: "2025-12-29", aerolinea: "Iberia" },
  { numeroVuelo: "AF202", origen: "París", destino: "Bogotá", fecha: "2025-12-28", aerolinea: "Air France" },
  { numeroVuelo: "DL303", origen: "Miami", destino: "Bogotá", fecha: "2025-12-27", aerolinea: "Delta" },
  { numeroVuelo: "UA404", origen: "Nueva York", destino: "Bogotá", fecha: "2025-12-26", aerolinea: "United" },
  { numeroVuelo: "KL505", origen: "Ámsterdam", destino: "Bogotá", fecha: "2025-12-25", aerolinea: "KLM" },
  { numeroVuelo: "LH606", origen: "Frankfurt", destino: "Bogotá", fecha: "2025-12-24", aerolinea: "Lufthansa" },
  { numeroVuelo: "AM707", origen: "Ciudad de México", destino: "Bogotá", fecha: "2025-12-23", aerolinea: "Aeroméxico" }
];

// Endpoint: todos los vuelos
app.get("/api/vuelos", (req, res) => {
  res.json(vuelos);
});

// Endpoint: vuelos por aerolínea
app.get("/api/vuelos/aerolinea/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
  const filtrados = vuelos.filter(v => v.aerolinea.toLowerCase() === nombre);
  res.json(filtrados);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});