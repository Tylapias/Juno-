import Header from "../components/Header";
import { useState } from "react";

export default function Home({ setPage }) {
    const [alerta, setAlerta] = useState(false);
  return (
    <>
      <Header setPage={setPage} />

      <div className="container">

        {/* HERO */}
        <div className="hero">
          <div>
            <h1>Segurança com descrição</h1>
            <p>Plataforma de apoio em situações de risco.</p>

            <button
              className="button"
              onClick={() => setPage("dashboard")}
              style={{ marginTop: "20px" }}
            >
              Acessar sistema
            </button>
          </div>

          <div className="image-box"></div>
        </div>

        {/* FUNCIONALIDADES */}
        <div style={{ marginTop: "60px" }}>
          <h2>Funcionalidades</h2>

          <div className="grid">
            <div
  className="card"
  style={{ cursor: "pointer" }}
  onClick={() => {
    alert(
      "🚨 ALERTA ENVIADO!\n\n📍 Localização: Recife (simulada)\n📡 Status: enviado\n👥 Contatos notificados"
    );
  }}
>
  Alerta rápido
</div>
            <div
  className="card"
  onClick={() => setPage("mapa")}
  style={{ cursor: "pointer" }}
>
  Monitoramento
</div>
            <div
  className="card"
  onClick={() => setPage("checkin")}
  style={{ cursor: "pointer" }}
>
  Check-in
</div>
          </div>
        </div>

        {/* MAPA */}
        <div style={{ marginTop: "60px" }}>
          <h2>Mapa de risco</h2>

          <div
            className="image-box"
            style={{
              background: "#181818",
              position: "relative",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                backgroundImage:
                  "linear-gradient(#2a2a2a 1px, transparent 1px), linear-gradient(90deg, #2a2a2a 1px, transparent 1px)",
                backgroundSize: "40px 40px"
              }}
            ></div>

            <div
              style={{
                width: "12px",
                height: "12px",
                background: "red",
                borderRadius: "50%",
                position: "absolute",
                top: "40%",
                left: "60%"
              }}
            ></div>
          </div>
        </div>

      </div>

      <div className="footer">
        Projeto acadêmico
      </div>
    </>
  );
}

<button
  className="button"
  style={{ background: "#a83232", marginTop: "20px" }}
  onClick={() => {
    alert("🚨 Alerta enviado!\nLocalização: Recife (simulada)\nContatos notificados.");
  }}
>
  Emergência
</button>