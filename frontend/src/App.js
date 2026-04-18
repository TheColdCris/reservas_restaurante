import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [restaurantes, setRestaurantes] = useState([]);
  const [reservas, setReservas] = useState([]);

  const [form, setForm] = useState({
    nombre: "",
    restaurante: "",
    fecha: "",
    personas: ""
  });

  useEffect(() => {
    cargarRestaurantes();
    cargarReservas();
  }, []);

  const cargarRestaurantes = async () => {
    const res = await axios.get("http://localhost:5000/restaurantes");
    setRestaurantes(res.data);
  };

  const cargarReservas = async () => {
    const res = await axios.get("http://localhost:5000/reservas");
    setReservas(res.data);
  };

  const reservar = async () => {
    await axios.post("http://localhost:5000/reservar", form);
    cargarReservas();
    alert("Reserva creada");
  };

  const cancelar = async (id) => {
    await axios.put(`http://localhost:5000/cancelar/${id}`);
    cargarReservas();
  };

  return (
    <div>
      <nav className="navbar">
        <h2>🍽 ReservaPro</h2>
        <span>Sistema Profesional</span>
      </nav>

      <div className="container">

        <div className="stats">

          <div className="box">
            <h3>{restaurantes.length}</h3>
            <p>Restaurantes</p>
          </div>

          <div className="box">
            <h3>{reservas.length}</h3>
            <p>Reservas</p>
          </div>

          <div className="box">
            <h3>
              {reservas.filter(r => r.estado === "Confirmada").length}
            </h3>
            <p>Confirmadas</p>
          </div>

        </div>

        <div className="grid">

          <div className="card">
            <h2>Nueva Reserva</h2>

            <input
              placeholder="Nombre Cliente"
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />

            <select
              onChange={(e) =>
                setForm({ ...form, restaurante: e.target.value })
              }
            >
              <option>Selecciona Restaurante</option>

              {restaurantes.map((r) => (
                <option key={r.id}>{r.nombre}</option>
              ))}
            </select>

            <input
              type="date"
              onChange={(e) => setForm({ ...form, fecha: e.target.value })}
            />

            <input
              placeholder="Cantidad Personas"
              onChange={(e) =>
                setForm({ ...form, personas: e.target.value })
              }
            />

            <button onClick={reservar}>Reservar Ahora</button>
          </div>

          <div className="card">
            <h2>Reservas Activas</h2>

            {reservas.map((r) => (
              <div className="reserva" key={r.id}>
                <h4>{r.nombre}</h4>
                <p>{r.restaurante}</p>
                <p>{r.fecha}</p>
                <p>{r.estado}</p>

                {r.estado !== "Cancelada" && (
                  <button onClick={() => cancelar(r.id)}>
                    Cancelar
                  </button>
                )}
              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
}

export default App;