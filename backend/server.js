const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "reservas_restaurante"
});

db.connect(err => {
  if (err) {
    console.log("Error conexión DB");
  } else {
    console.log("MySQL conectado");
  }
});

app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.get("/restaurantes", (req, res) => {
  db.query("SELECT * FROM restaurantes", (err, result) => {
    res.json(result);
  });
});

app.get("/reservas", (req, res) => {
  db.query("SELECT * FROM reservas", (err, result) => {
    res.json(result);
  });
});

app.post("/reservar", (req, res) => {
  const { nombre, restaurante, fecha, personas } = req.body;

  db.query(
    "INSERT INTO reservas(nombre, restaurante, fecha, personas, estado) VALUES (?, ?, ?, ?, 'Confirmada')",
    [nombre, restaurante, fecha, personas],
    (err, result) => {
      res.json({ mensaje: "Reserva creada" });
    }
  );
});

app.put("/cancelar/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE reservas SET estado='Cancelada' WHERE id=?",
    [id],
    (err, result) => {
      res.json({ mensaje: "Reserva cancelada" });
    }
  );
});

app.listen(5000, () => {
  console.log("Servidor en puerto 5000");
});