import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [logueado, setLogueado] = useState(false);
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");

  const [restaurantes, setRestaurantes] = useState([]);
  const [reservas, setReservas] = useState([]);

  const [form, setForm] = useState({
    nombre: "",
    restaurante: "",
    fecha: "",
    personas: ""
  });

  useEffect(() => {
    if (logueado) {
      cargarRestaurantes();
      cargarReservas();
    }
  }, [logueado]);

  const login = () => {
    if (correo === "admin@admin.com" && clave === "1234") {
      setLogueado(true);
    } else {
      alert("Credenciales incorrectas");
    }
  };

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
  };

  const cancelar = async (id) => {
    await axios.put(`http://localhost:5000/cancelar/${id}`);
    cargarReservas();
  };

  if (!logueado) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h1>🍽 ReservaPro</h1>
          <p>Iniciar Sesión</p>

          <input
            placeholder="Correo"
            onChange={(e) => setCorreo(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            onChange={(e) => setClave(e.target.value)}
          />

          <button onClick={login}>Entrar</button>

          <small>admin@admin.com | 1234</small>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <h2>🍽 ReservaPro</h2>
        <button onClick={() => setLogueado(false)}>Salir</button>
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

            <input placeholder="Nombre"
              onChange={(e)=>setForm({...form,nombre:e.target.value})}
            />

            <select
              onChange={(e)=>setForm({...form,restaurante:e.target.value})}
            >
              <option>Seleccione</option>

              {restaurantes.map((r)=>(
                <option key={r.id}>{r.nombre}</option>
              ))}
            </select>

            <input type="date"
              onChange={(e)=>setForm({...form,fecha:e.target.value})}
            />

            <input placeholder="Personas"
              onChange={(e)=>setForm({...form,personas:e.target.value})}
            />

            <button onClick={reservar}>Reservar</button>
          </div>

          <div className="card">
            <h2>Reservas</h2>

            {reservas.map((r)=>(
              <div className="reserva" key={r.id}>
                <h4>{r.nombre}</h4>
                <p>{r.restaurante}</p>
                <p>{r.fecha}</p>
                <p>{r.estado}</p>

                {r.estado !== "Cancelada" && (
                  <button onClick={()=>cancelar(r.id)}>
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