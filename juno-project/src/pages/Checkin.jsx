import { useState, useEffect } from "react";
import Header from "../components/Header";

export default function Checkin({ setPage }) {
  const [ativo, setAtivo] = useState(false);
  const [confirmado, setConfirmado] = useState(false);

  // simulação de alerta automático
  useEffect(() => {
    if (ativo && !confirmado) {
      const timer = setTimeout(() => {
        alert("⚠️ Alerta: você não confirmou chegada!");
      }, 10000); // 10 segundos

      return () => clearTimeout(timer);
    }
  }, [ativo, confirmado]);

  return (
    <>
      <Header setPage={setPage} />

      <div className="container">

        <h1>Check-in de Segurança</h1>

        {!ativo && (
          <>
            <p>Defina seu destino:</p>

            <input
              placeholder="Ex: Casa, Trabalho..."
              style={{
                padding: "10px",
                width: "100%",
                marginTop: "10px",
                borderRadius: "8px",
                border: "none"
              }}
            />

            <button
              className="button"
              style={{ marginTop: "20px", width: "100%" }}
              onClick={() => setAtivo(true)}
            >
              Iniciar trajeto
            </button>
          </>
        )}

        {ativo && !confirmado && (
          <>
            <p style={{ marginTop: "20px" }}>
              Trajeto iniciado... aguardando confirmação.
            </p>

            <button
              className="button"
              style={{ marginTop: "20px", width: "100%" }}
              onClick={() => setConfirmado(true)}
            >
              Confirmar chegada
            </button>
          </>
        )}

        {confirmado && (
          <p style={{ marginTop: "20px", color: "#4caf50" }}>
            ✔ Chegada confirmada com segurança!
          </p>
        )}

        {/* VOLTAR */}
        <button
          className="button"
          style={{ marginTop: "40px", width: "100%" }}
          onClick={() => setPage("home")}
        >
          ← Voltar
        </button>

      </div>
    </>
  );
}